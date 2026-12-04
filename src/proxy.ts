import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { categorySection, toCategorySlug } from "@/lib/category";
import { articleRedirect } from "@/lib/article-redirects";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);

  // Fotos de WordPress: /wp-content/uploads/<ruta> → misma ruta en el bucket
  // público wp-uploads de Supabase. Por prefijo, sin consultar la base. El
  // destino es otro host, así que no hay bucle aunque la ruta no exista.
  // trim(): la env var en Vercel trae un salto de línea al final.
  const UPLOADS_PREFIX = "/wp-content/uploads/";
  if (pathname.startsWith(UPLOADS_PREFIX) && pathname.length > UPLOADS_PREFIX.length) {
    const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
    if (base) {
      // El bucket guarda solo originales: "-300x200" y "-scaled" se sacan
      // (misma regla que originalPath en src/lib/legacy-images.ts).
      const path = pathname
        .slice(UPLOADS_PREFIX.length)
        .replace(/-\d+x\d+(\.\w+)$/, "$1")
        .replace(/-scaled(\.\w+)$/, "$1");
      return NextResponse.redirect(
        `${base}/storage/v1/object/public/wp-uploads/${path}${request.nextUrl.search}`,
        301
      );
    }
  }

  // Artículos viejos absorbidos por una guía de /destinos o una ficha de
  // catálogo (ver src/lib/article-redirects.ts). Real HTTP 301: redirect()
  // inside a page component only produces a 200 + meta-refresh in this
  // Next.js version.
  const absorbedBy = articleRedirect(pathname.replace(/\/+$/, ""));
  if (absorbedBy) {
    return NextResponse.redirect(new URL(absorbedBy, request.url), 301);
  }

  // /categoria/{slug} de una categoría con sección propia → la sección
  // (mapa en src/lib/category.ts)
  const categoryMatch = pathname.match(/^\/categoria\/([^/]+)\/*$/);
  const section = categoryMatch && categorySection(categoryMatch[1]);
  if (section) {
    return NextResponse.redirect(new URL(section, request.url), 301);
  }

  // Redirect old flat-slug article URLs: /{slug} or /en/{slug}
  const isEsFlat = segments.length === 1;
  const isEnFlat = segments.length === 2 && segments[0] === "en";

  if (isEsFlat || isEnFlat) {
    const articleSlug = isEnFlat ? segments[1] : segments[0];
    const lang = isEnFlat ? "en" : "es";

    const lookup = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { getAll: () => [], setAll: () => {} } }
    );
    const { data } = await lookup
      .from("articles")
      .select("category")
      .eq("slug", articleSlug)
      .eq("language", lang)
      .eq("status", "published")
      .maybeSingle();

    if (data) {
      const catSlug = toCategorySlug(data.category ?? "");
      if (catSlug === "recursos-descargables") {
        return NextResponse.redirect(new URL("/", request.url), 301);
      }
      const target = lang === "en"
        ? `/en/${catSlug}/${articleSlug}`
        : `/${catSlug}/${articleSlug}`;
      return NextResponse.redirect(new URL(target, request.url), 301);
    }
  }

  // Redirect stale WordPress article URLs — wrong/old category prefix
  // (/lugares-patagonia/chalten-...) or deeper dead page hierarchy
  // (/proyecto-patagonia/espacios/domo/preparacion-terreno-domo) — both are
  // leftover links baked into migrated article content. The real article
  // slug is always the last segment; a mismatch against its current
  // category means everything before it is stale. This must run as a real
  // HTTP redirect here rather than in the page component: `redirect()` /
  // `permanentRedirect()` called from a Server Component only inserts a
  // client-side meta-refresh tag (200 OK) in this Next.js version, not an
  // actual 301 — see next/dist/client/components/redirect.d.ts.
  const RESERVED_FIRST_SEGMENTS = new Set(["api", "admin", "auth"]);
  if (segments.length >= 2 && !RESERVED_FIRST_SEGMENTS.has(segments[0])) {
    const isEnDeep = segments[0] === "en";
    const lang = isEnDeep ? "en" : "es";
    const articleSlug = segments[segments.length - 1];

    const lookup = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { cookies: { getAll: () => [], setAll: () => {} } }
    );
    const { data } = await lookup
      .from("articles")
      .select("category")
      .eq("slug", articleSlug)
      .eq("language", lang)
      .eq("status", "published")
      .maybeSingle();

    if (data) {
      const catSlug = toCategorySlug(data.category ?? "");
      const target =
        catSlug === "recursos-descargables"
          ? "/"
          : isEnDeep
            ? `/en/${catSlug}/${articleSlug}`
            : `/${catSlug}/${articleSlug}`;
      if (pathname.replace(/\/+$/, "") !== target) {
        return NextResponse.redirect(new URL(target, request.url), 301);
      }
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  let supabaseResponse = NextResponse.next({ request: { headers: requestHeaders } });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request: { headers: requestHeaders },
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  return supabaseResponse;
}

export const config = {
  matcher: [
    // El matcher general excluye las extensiones de imagen: las fotos viejas
    // de WordPress necesitan su propia entrada.
    "/wp-content/uploads/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

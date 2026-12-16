# DECISIONS

> Registro de decisiones, con la más nueva arriba. No se borra nada: si una decisión cambia, se agrega una nueva y la vieja se marca `Reemplazada por …`.
> Las reglas vigentes viven en `CLAUDE.md` y `.claude/rules/`. Acá van el **porqué** y el contexto.
> Si un motivo dice _(a completar)_, completarlo cuando se sepa. No inventarlo.

Formato:

```
## AAAA-MM-DD — Título corto
**Decisión:** qué se decidió.
**Motivo:** por qué.
**Detalle:** alcance, alternativas descartadas, archivos afectados.
**Estado:** Vigente | Reemplazada por <fecha — título>
```

---

## 2026-12-16 — Llao llao: cuerpo largo solo con el CAA y la ficha del Ministerio del Medio Ambiente de Chile; CIEFAP y Ficha 42 solo como generales
**Decisión:** la ficha `/gastronomia/llao-llao-patagonia` pasa a `secciones`. Lo específico de *Cyttaria* sale del CAA (art. 1249: descripción del género y cuatro especies, *C. darwinii, harioti, hookeri, johowii*; art. 1249 bis: modo de consumo «crudo o cocido»; el rótulo lleva la forma de uso si el producto no se vende así; la leyenda de 100 g y la prohibición de venta al peso nombran a otros géneros) y de la ficha PAC de *C. hariotii* del Comité de Clasificación del Ministerio del Medio Ambiente de Chile (hospedantes, medidas, olor y sabor, temporada, amenazas). Se sacó: Nahuel Huapi y Cerro Llao Llao, significado mapudungún, «pan de indio», usos culinarios, «indicador de la salud del bosque» y la relación simbiótica.
**Motivo:** regla "datos solo de fuentes oficiales" y seguridad (hongos silvestres). Sigue a 2026-12-16 (morillas).
**Detalle:** ni el CIEFAP ni la Ficha 42 mencionan *Cyttaria* ni llao llao (búsqueda en el texto completo): sus indicaciones van como generales, y la ficha avisa que no se sabe si sirven para estromas gelatinosos. La temporada (octubre a diciembre aprox.) es una observación personal citada en la ficha chilena y vale para Chile: para la Patagonia argentina no se afirma. La clasificación «preocupación menor» es una propuesta preliminar (enero de 2025) y de Chile; se la cita así. No se encontró fuente oficial sobre usos, permisos o método de recolección sustentable: no se afirma nada. El CAA no dice qué especie es el llao llao y la ficha chilena trae *C. darwinii* como sinónimo parcial: se informan las dos cosas sin resolver. Un resumen de CONICET Digital sobre levaduras en *C. hariotii* apareció en la búsqueda pero no se leyó, y no se usó. Portada: sin cambios (ver STATUS).
**Estado:** Vigente

## 2026-12-16 — Morillas: cuerpo largo solo con CAA, CIEFAP/Ficha 42 (generales) y un resumen del CONICET; sin temporada ni precio
**Decisión:** la ficha `/gastronomia/recoleccion-morillas-patagonia-consejos` pasa a `secciones`. Lo específico de *Morchella* sale solo del CAA (art. 1249: descripción del género y «todas las especies del género son comestibles»; art. 1249 bis: «cocidos mínimo 10 minutos» para *M. conica, elata, esculenta, intermedia* y *hortensis*; rótulo con la forma de cocción y la leyenda de 100 g; venta al detalle o al peso prohibida) y, para el hábitat, del resumen de Pildain, Visnovsky y Barroetaveña (2014, *Fungal Biology*, CONICET Digital). Las indicaciones del CIEFAP y de la Ficha 42 (recolección, limpieza, secado, conservación, cocina) se citan como **generales para hongos**, no como de las morillas. Se sacó lo sin fuente: temporada (mediados de septiembre a fines de octubre; fines de marzo a principios de mayo), precio, técnicas para encontrarlas, conservación en frascos con laurel y usos (tagliatelle, ravioles). La ficha dice que ninguna fuente leída informa fechas de fructificación. Se cambió el `metaTitle` («Dónde Buscarlas y Cuándo» → «Dónde Crecen y Cómo Comerlas») porque la temporada ya no se afirma.
**Motivo:** regla "datos solo de fuentes oficiales" y seguridad (hongos silvestres). Sigue a 2026-12-13 (hongo de pino) y 2026-12-04 (conservas y preparación de hongos con fuente citada).
**Detalle:** ni la guía del CIEFAP (65 páginas) ni la Ficha 42 mencionan *Morchella* (búsqueda en el texto completo). El resumen del CONICET es un trabajo científico con una autora del CIEFAP, no una publicación institucional: se usó solo para hábitat y está atribuido. El CAA lista cinco especies en 1249 bis y el estudio identificó otros linajes (*M. frustrata, M. septimelata* y uno sin nombre): el texto no dice qué modo corresponde a las demás, y la ficha lo aclara y no propone otro tratamiento que «cocidas, mínimo 10 minutos». No se encontró normativa oficial sobre recolección en parques o bosques: no se afirma nada. El BO se leyó el 2026-12-16 desde el navegador del panel (la edición del aviso 322986 es la Resolución Conjunta 4/2025, fechada 14/03/2025 y publicada 26/03/2025); no se verificó si hubo modificaciones posteriores.
**Estado:** Vigente

## 2026-12-13 — Hongo de pino: cuerpo largo solo con CIEFAP, Ficha 42 y CAA; sin reglas de recolección
**Decisión:** la ficha `/gastronomia/hongo-de-pino-recoleccion-secado-usos` pasa a `secciones` con la guía de hongos silvestres comestibles del CIEFAP (2016, publicada por Río Negro), la Ficha 42 y el CAA. Se sacó lo que no tenía fuente: propiedades nutricionales (la Ficha 42 es general, no de esta especie), «años sin perder aroma», devolver restos para favorecer brotes (el CIEFAP solo dice dejar en el lugar lo que no se aprovecha), criterios de identificación propios. No se afirma nada sobre permisos ni restricciones de recolección.
**Motivo:** regla "datos solo de fuentes oficiales" y seguridad (hongos silvestres).
**Detalle:** el CIEFAP coincide con el CAA en «secos o, si frescos, bien cocidos». Para la limpieza prevalece el CIEFAP (retirar la cutícula) sobre la Ficha 42 (general, «nunca pelar»). Del recetario del CIEFAP solo van las recetas asignadas a Suillus (el risotto es de Rhizopogon). La búsqueda de reglas en parques solo trajo notas de prensa, no normativa oficial: queda afuera. El BO bloquea el acceso automatizado; no se reconfirmó el art. 1249 bis hoy (vale la lectura del 2026-12-12).
**Estado:** Vigente

## 2026-12-12 — Escabeche de hongos: se corrige el modo de consumo de Suillus luteus y se saca la receta de la Ficha 42
**Decisión:** (1) El art. 1249 bis (Resolución Conjunta 4/2025, BO 26/03/2025) asigna a *Suillus luteus* (con *S. granulatus*, *S. lakei* y *Ganoderma lucidum*) «cocidos y desecados»; «cocidos mínimo 10 minutos» es de las *Morchella*. La ficha decía lo contrario: corregido (sección, FAQ). (2) Se sacaron los pasos, ingredientes y tiempos de la receta de la Ficha 42: queda el link atribuido y la aclaración de que el documento no informa pH final ni tratamiento térmico de esterilización (solo pide un frasco esterilizado). (3) La ficha no afirma a qué especie corresponde «cocidos en vinagre o escabechado»: se sacó toda mención. (4) El link de la Guía de Botulismo 2016 (PRECOTOX) pasa a la copia del Gobierno de Mendoza.
**Motivo:** regla "datos solo de fuentes oficiales"; el error de (1) venía de leer mal la tabla aplanada del BO (el modo de consumo va después de la lista de especies). Reemplaza en parte a 2026-12-04 (preparación y conservación repuestas): lo de la receta y el «mínimo 10 minutos».
**Detalle:** el texto del BO se leyó completo del aviso 322986. **No verificado:** desde este entorno no abrieron ni `bancos.salud.gob.ar` (timeout) ni la copia de Mendoza (301 a una portada), así que las cifras de la guía (pH 4,5, 10 °C, 4,3 a 20 °C, 121 °C, 100 °C por 30 min) siguen como las dejó la lectura del 2026-12-04 en una copia de la ATA y no se recontrastaron; tampoco abrió el Anexo II del Acta CONAL 138 (404), así que no se comparó con el BO. Pendiente: abrir el PDF desde Argentina o desde el navegador de la usuaria.
**Estado:** Vigente

## 2026-12-04 — Fotos viejas de WordPress: 301 por prefijo al bucket de Supabase
**Decisión:** `src/proxy.ts` redirige con 301 `/wp-content/uploads/<ruta>` a `<SUPABASE_URL>/storage/v1/object/public/wp-uploads/<ruta>` (con `trim()`), sin consultar la base y conservando la query.
**Motivo:** la búsqueda de imágenes tenía 83.970 impresiones y 187 clics en 28 días (auditoría del 29/10, punto 7) y esas URLs daban error.
**Detalle:** el `matcher` general excluye `.jpg`, `.png` y similares, así que se sumó `/wp-content/uploads/:path*`. Destino en otro host: no hay bucle. Rutas inexistentes terminan en el 400 de Supabase. Las variantes de tamaño (`-300x200`, `-scaled`) no existen en el bucket: el proxy les saca el sufijo con regex (como `originalPath` en `legacy-images.ts`) y redirige al original. Las fotos que no se recuperaron del hosting viejo (54% según la auditoría de contenido) tampoco tienen copia. Falta la regla del firewall de Vercel (de la usuaria).
**Estado:** Vigente

## 2026-12-04 — Escabeche de hongos: preparación y conservación repuestas solo con fuentes oficiales citadas
**Decisión:** la ficha `/gastronomia/hongos-de-pino-en-escabeche` vuelve a tener preparación y conservación, pero cada bloque va atribuido y con link (`fuentes` en `GastronomiaSubseccion`): forma de consumo de Suillus luteus según el CAA (art. 1249 bis, Resolución Conjunta 4/2025, BO 26/03/2025), receta de la Ficha 42 del Ministerio de Agricultura (2015) y riesgo de botulismo según el Senasa (2023) y el Ministerio de Salud de Río Negro (2025). Las dos temáticas (consumo del hongo / conserva casera) van en secciones separadas. Se mantiene el aviso de riesgos.
**Motivo:** regla "datos solo de fuentes oficiales". Complementa 2026-12-04 (sin receta): no la reemplaza en lo que sigue sin fuente (no hay plazo de conservación, porque ninguna fuente leída lo da para este escabeche).
**Detalle:** sin cifras de memoria. La receta reproduce lo que dice la ficha (no especifica especie, ni vida útil, ni pH). Del Ministerio de Salud de Río Negro no se copió el tiempo de calentado (el texto dice «10, 20 minutos» con coma). No se usó la nota de Mendoza (es de tomate). La Boletín Oficial y las notas provinciales se leyeron con un fetch que resume; la Ficha 42 y el Senasa, completos. La Guía de Botulismo 2016 se leyó completa en una copia de la Asociación Toxicológica Argentina (toxicologia.org.ar), porque la URL de Mendoza redirige y la oficial de salud.gob.ar no respondió; la ficha linkea la oficial (`bancos.salud.gob.ar`, sin abrir desde acá): verificar que abra y que el texto coincida. Se incluyeron los números que da la guía (pH 4,5; 4,3 del CAA citado en su nota al pie; baño María insuficiente para esporas; 100 °C por 30 minutos para la toxina).
**Estado:** Vigente

## 2026-12-04 — Escabeche de hongos sin receta ni conserva; mermelada alineada con el recorte
**Decisión:** la ficha `/gastronomia/hongos-de-pino-en-escabeche` ya no trae receta, tiempos de cocción, acidez ni plazos de conservación (se sacaron de `secciones`, descripción, datos, FAQ y metas). Muestra un aviso visible (`aviso` en `GastronomiaEntry`) sobre los riesgos de la conserva casera de hongos y remite a información oficial, sin números. En la mermelada se sacaron de descripción, datos y FAQ vitamina C, antioxidantes, sistema inmunológico, ferias y conservación, como ya hacía el recorte del 2026-11-12.
**Motivo:** regla "datos solo de fuentes oficiales" y riesgo de seguridad alimentaria (botulismo, acidez, hongos silvestres): la receta no estaba verificada. Reemplaza en parte a 2026-11-30, que había dejado la receta y los plazos de la ficha "sin verificar".
**Detalle:** `metaTitle` y `metaDescription` del escabeche dejan de prometer "receta" (la ficha tiene ~850 impresiones: medir CTR). Se corrigió el ítem de novedades que decía "receta paso a paso" para el escabeche. Sin cambios en kuchen, otras fichas ni AdSlot. Lo que queda sin fuente en la mermelada (nombre científico, cosecha, receta y proporciones) está listado en el recorte y no estaba en el alcance.
**Estado:** Vigente

## 2026-11-30 — Las fichas de gastronomía pueden tener cuerpo largo (`secciones`) y no se leen desde `articles`
**Decisión:** `GastronomiaEntry` suma `secciones?` (título, ancla, párrafos, lista, pasos y subsecciones H3). Se renderiza después de `descripcion` y antes de la FAQ, con H2/H3 reales. El texto vive en `src/lib/gastronomia/secciones.ts`, no inline en el catálogo.
**Motivo:** `/gastronomia/[slug]` no lee `articles.content`, así que los textos largos recuperados no se veían. Las fichas con más impresiones (hongo de pino 4.454, morillas 1.589, llao-llao 1.432, kuchen 1.168, escabeche 850, cordero 966 en 28 días) son cortas.
**Detalle:** cargadas kuchen, mermelada (versión recortada) y escabeche, solo con texto ya existente en `seo/articles/recuperados/`. Sin links internos ni fotos del HTML original. Del escabeche se dejó afuera lo que `hongos-de-pino-en-escabeche.revision.md` marca sin fuente o contradictorio (conservación "varios meses en alacena", origen español, especies de pino, la frase "hongos crudos"); la conservación usa los plazos de la ficha (15 días cerrado, 5 a 7 abierto). La receta y los tiempos de cocción siguen sin verificar (puntos 4, 7 y 9 de la revisión). Sin cambios en AdSlot (el in-article queda después de las secciones), JSON-LD ni hreflang.
**Estado:** Vigente

## 2026-11-26 — Filtro de outreach de catálogos turísticos: dominio + frases (2 o más)
**Decisión:** `looksLikeSpam()` bloquea el dominio `touristfare.com` y cualquier mensaje con 2 o más frases de `OUTREACH_PHRASES` (inglés, minúsculas, asunto + mensaje). Una sola coincidencia no bloquea.
**Motivo:** el outreach de "directorios de ofertas turísticas" pasaba Turnstile y las frases de lead-gen; frases como "no commission" pueden aparecer solas en una consulta legítima, por eso el umbral de 2.
**Detalle:** se normalizan comillas y apóstrofes tipográficos antes de comparar. `scripts/list_spam_contact_messages.py` repite el dominio y el grupo (y ahora también revisa el texto, no solo el dominio). Sin cambios en Turnstile, honeypot, rate limit ni las frases de lead-gen. Complementa 2026-11-04 (Turnstile + filtro de lead-gen).
**Estado:** Vigente


## 2026-11-25 — Los SQL manuales se pasan por el chat, no como archivos nuevos
**Decisión:** el SQL manual nuevo se le entrega a la usuaria en el chat (listo para pegar en el SQL Editor), idempotente y con su insert en `sql_log`. No se crean más archivos en `seo/updates/`.
**Motivo:** pedido de la usuaria; los corre pegándolos, la carpeta se le llenaba de archivos.
**Detalle:** los archivos existentes de `seo/updates/` quedan como histórico. Reemplaza en parte la regla "un archivo por cambio" de la decisión 2026-11-25 (Registro de SQL manuales en `sql_log`): sigue vigente el insert en `sql_log` y el seguimiento en "Pendientes manuales".
**Estado:** Vigente


## 2026-11-25 — "¿Es seguro viajar a la Patagonia?": se reescribe el artículo existente, no se crea otra página
**Decisión:** el artículo `/consejos/preguntas-region-patagonia` y su par `/en/tips/questions-region-patagonia` se reescriben en la misma URL (sin 301) como guía de seguridad, con ES y EN de misma estructura. El embudo `TravelFunnel` apunta a las guías de Bariloche y El Calafate.
**Motivo:** la URL EN ya concentra las impresiones de "is patagonia safe to visit" (9.638 en 28 días, posición 8,6) y tiene el par hreflang; una página nueva arrancaría de cero y dejaría la vieja compitiendo con otra. El contenido viejo (ropa, equipamiento, historia, sin fuentes oficiales) no cumplía la regla de datos y la ropa ya está en `guia-ropa-outdoor-patagonia`.
**Detalle:** cada dato lleva su fuente oficial y fecha, consultada el 2026-11-25 (avisos de Canadá y del Reino Unido, APN, CONAF, Ministerio de Salud, Boletín Oficial, argentina.gob.ar y chile.gob.cl). Se descartó el aviso del Departamento de Estado de EE. UU. (la página bloquea la consulta automática). **Seguro al ingresar:** no se afirma que se exija. El DNU 366/2025 prevé una declaración jurada de seguro, pero el art. 123 bis de la Ley 25.871 la hace exigible "una vez reglamentada"; no se encontró la reglamentación ni el requisito en Migraciones, y la página de ingreso del FCDO (7/05/2026) no lo menciona. La Resolución 1066/2026 solo alcanza a hospitales del Estado nacional. Textos: `seo/articles/preguntas-region-patagonia.{es,en}.html` + `.json`; contenido anterior respaldado en `seo/articles/recuperados/*previo-2026-11-25.html`. `scripts/upsert_articles.py` gana `keep_cover` (sin eso borraba la portada). `seo_title` EN en pregunta, como ya se había decidido en el commit 2aea118 (excepción a la regla de `seo-geo.md`); el ES va sin pregunta. Se actualizó la fila EN de `seo/updates/2026-11-23-ctr.sql` para que re-correrlo no pise el título nuevo. Los números de emergencia de Chile salen de una página de chile.gob.cl con más de 3 años (el artículo lo avisa). A revisar: datos que cambian (avisos de viaje, reglamentación del seguro); medir CTR a ~28 días.
**Estado:** Vigente

## 2026-11-25 — Registro de SQL manuales en `sql_log` y un archivo por cambio
**Decisión:** cada SQL de `seo/updates/` termina con un insert en `sql_log(file)` (upsert, actualiza `applied_at`), y cada cambio de contenido va en su propio archivo. El estado de cada uno se lleva en "Pendientes manuales" de `docs/STATUS.md`.
**Motivo:** los SQL se corren a mano y no quedaba registro de cuáles se habían corrido; el de recuperar cuerpos juntaba 7 artículos, así que no se podía correr ni registrar de a uno.
**Detalle:** migración `009_sql_log.sql` (idempotente, RLS activado sin políticas: solo se accede desde el SQL Editor o con service role). `2026-11-05-recuperar-cuerpos.sql` queda como histórico con una nota; sus 7 bloques están en `2026-11-05-recuperar-<articulo>.sql`. El contenido de los UPDATE no se tocó. Los SQL de gastronomía (kuchen, escabeche, mermelada) actualizan `articles`, pero `/gastronomia/[slug]` se arma desde el catálogo: no tienen efecto visible. Un SQL corrido antes de esta fecha no figura en `sql_log` hasta que se re-corra (son idempotentes).
**Estado:** Vigente

## 2026-11-17 — Prueba de 90 días: embudo de viaje desde los artículos con más tráfico
**Decisión:** los artículos con mucho tráfico muestran un bloque "Planeá tu viaje" (`TravelFunnel`) con 2 tarjetas a guías de destino y un link a GetYourGuide armado con el primer `gygQuery` de las guías. Se prueba 90 días; arranca con el Estrecho de Magallanes (ES y EN).
**Motivo:** llevar el tráfico de los artículos a las guías y a GetYourGuide. El pedido citaba esta decisión como ya registrada, pero no estaba en el archivo; se registra acá.
**Detalle:** qué artículos lo tienen: `src/lib/article-funnels.ts` (`idioma:slug` → slugs de guías; sumar uno es una entrada). Se renderiza en `ArticleLayout` después de `bodyStart` y antes del `AdSlot` del contenido (sin cambiar cantidad ni posición de anuncios). Sin datos nuevos: títulos y subtítulos salen de la guía. Medición (`AffiliateClickTracker`): los links llevan `data-funnel`; GetYourGuide manda `affiliate_click` con `placement_type: "embudo"` y las guías `funnel_click` con `page_slug`, `language` y `placement_type: "embudo"` (mismos parámetros de siempre, sin dimensiones nuevas en GA4). Si ninguna guía tiene `gygQuery`, no se muestra el link.
**Estado:** Vigente

## 2026-11-12 — Secciones con subcategorías: "Todas" por defecto, subcategorías como filtros, paginación de 24
**Decisión:** gastronomía, fauna, flora y arqueología muestran todas las fichas por defecto ("Todas (N)", link a la URL base). `?cat=<válida>` filtra; `?cat=<inválida>` es "Todas". Paginación de 24 (`PAGE_SIZE`) con `?page=N`: inválido cae a 1, fuera de rango da 404. Canonical: base para la página 1 y para cualquier `?cat=`; `?page=N` propio solo en page >= 2 sin filtro. El hreflang no cambia.
**Motivo:** con la primera subcategoría como vista por defecto, el resto del catálogo quedaba detrás de pestañas y la home de la sección indexaba solo una parte.
**Detalle:** `src/lib/listing.ts` (helpers) y `src/components/Pagination.tsx` (`<a>` reales). El texto del pedido citaba esta decisión como ya registrada, pero no estaba en el archivo; se registra acá. El pedido suponía 37 fichas en fauna; el catálogo tiene 17, así que hoy no hay paginador en ninguna sección. Arqueología no tenía `pageAlternates` ni `SectionArticles`: no se sumaron.
**Estado:** Vigente

## 2026-11-12 — Mermelada de rosa mosqueta (ES): versión recortada, solo con lo que tiene fuente
**Decisión:** el artículo ES se publica sin propiedades de salud, fechas e historia, exportación/orgánico, "mejores ferias", afirmaciones de conservación/envasado ni el video. Se conserva la descripción del fruto, las dos recetas y las preguntas que no dependen de datos sin fuente. Va en un SQL propio con un solo UPDATE, y se sacó el bloque del SQL del 2026-11-05.
**Motivo:** regla de dominio "si no hay fuente, el dato no va"; los 24 puntos de `.revision.md` seguían sin contrastar.
**Detalle:** `seo/updates/2026-11-12-mermelada-recortada.sql`; lista de lo sacado en `seo/articles/recuperados/mermelada-rosa-mosqueta-patagonica.recorte.md`. Quedan sin fuente algunos datos menores (nombre científico, zonas, cosecha, proporciones) y la ficha de `gastronomia/catalog.ts` sigue con las afirmaciones viejas: pendiente. Complementa 2026-11-05 (recuperar cuerpos). No se tocó el par EN ni la base.
**Estado:** Vigente

## 2026-11-12 — Novedades al día con el contenido de las rutinas y criterio de versión
**Decisión:** los PR de contenido de las rutinas siguen sin tocar `novedades.ts`. En cambio, la próxima tarea de código pone novedades al día con lo que las rutinas publicaron desde la última edición del archivo (un ítem por guía nueva). Una versión nueva se abre cuando aparece una sección o función nueva, o cuando cambia el mes respecto de la fecha de la entrada `esUltima`; si no, los ítems se suman a la actual. Solo se confirma con la usuaria cuando cambia el número.
**Motivo:** desde el 2026-10-28 las guías publicadas por rutinas no llegaban a novedades (Coyhaique, San Martín de los Andes y Puerto Williams estaban publicadas y sin registrar), y la 1.7 venía juntando ítems desde octubre sin criterio para cerrarla.
**Detalle:** complementa 2026-09-29 (novedades se actualizan solas) y 2026-10-28 (los PR de contenido no tocan STATUS, DECISIONS ni novedades). Se descartó que las rutinas editen `novedades.ts`: es el archivo compartido que generaba los conflictos. Lo que ve el lector se sigue filtrando con "Nunca publicar" de `.claude/rules/novedades.md`: nada interno entra a la página pública. Las reglas quedan en ese archivo.
**Estado:** Vigente

## 2026-11-12 — Medir los clics a GetYourGuide con un evento de GA4
**Decisión:** Se mide cada clic a GetYourGuide con el evento `affiliate_click`.
**Motivo:** No sabemos qué páginas generan interés de reserva, y la monetización del sitio depende de eso.
**Detalle:** Parámetros: slug, idioma y tipo de ubicación. No se agregan enlaces nuevos. Un solo listener delegado (`src/components/AffiliateClickTracker.tsx`, montado en `layout.tsx`) que cuenta los clics en `<a>` con host `getyourguide.com`: cubre guías, parques, senderos, escalada, planificador y links dentro de artículos. Parámetros del evento: `page_slug` (último tramo de la ruta), `language` (`es`/`en`, por el prefijo `/en`), `placement_type` (`guia`, `parque`, `sendero`, `escalada`, `planificador`, `mapa`, `articulo` para `/[categoria]/[slug]`, `otro`) y `affiliate: "getyourguide"`. Sin banner de cookies en el sitio: no hay consentimiento que respetar. En GA4 hay que registrar `page_slug`, `language` y `placement_type` como dimensiones personalizadas del evento para verlas en los informes.
**Estado:** Vigente

## 2026-11-11 — Artículos atemporales: sin fecha ni banner de "sitio anterior"
**Decisión:** No mostrar fecha ni banner de "sitio anterior" en los artículos, salvo en una lista corta de excepciones temporales.
**Motivo:** Los artículos viejos se ven desactualizados aunque el contenido siga vigente.
**Detalle:** Excepciones: eclipse-solar-anular-esquel-2027, annular-solar-eclipse-2027, tulipanes-trevelin, trevelin-tulip-fields. El JSON-LD conserva datePublished; no se agrega dateModified. La lista es una sola constante (`DATED_ARTICLE_SLUGS` en `src/lib/dated-articles.ts`) usada por `ArticleLayout` y `ArticleTile`.
**Estado:** Vigente

## 2026-11-10 — Guías: indexación manual solo de las 3 viejas desconocidas; pausar la rutina diaria
**Decisión:** se pide indexación manual (Search Console) solo de las 3 URLs viejas que siguen "desconocidas para Google": `/destinos/bariloche`, `/en/guides/ushuaia` y `/en/guides/punta-arenas`. Las otras 4 desconocidas (Coyhaique EN, San Martín de los Andes EN, Esquel ES, Puerto Williams EN) son recientes y se esperan sin pedir nada. La rutina `guia-destino-diaria` se pausa.
**Motivo:** _(a completar: el texto de la usuaria no llegó con el pedido; no se inventa)_.
**Detalle:** corrige la medición de 2026-11-06: las fechas de alta de `git log --diff-filter=A` marcaban 28/10 para 10 guías por el split "una guía = un archivo" (`728ce1c`). Las fechas reales salen del historial de `catalog.ts` y están en `docs/audits/2026-11-guias-search-console.md`: Ushuaia 10-01, El Calafate 10-03, Bariloche 10-05, Natales y Chaltén 10-20, Madryn 10-21, Puerto Varas y Punta Arenas 10-23, Pucón 10-26, Chiloé 10-27, Coyhaique 10-29, SMA 10-30, Esquel 11-02, Puerto Williams 11-03. Al 2026-11-06 las guías tienen entre 3 y 36 días; Bariloche ES (32), Ushuaia EN (36) y Punta Arenas EN (14) son las 3 viejas desconocidas. Recalculado el periodo por URL: ES 216 impresiones y 2 clics, EN 119 y 1 clic; 13 de 14 guías con impresiones (solo Bariloche sin ninguna). Esta tarea solo registró la decisión: no se pidió ninguna indexación ni se pausó la rutina (eso lo hace la usuaria desde Search Console y la app).
**Estado:** Vigente

## 2026-11-06 — Medir las guías de destino en Search Console (solo lectura)
**Decisión:** la primera medición de las 14 guías se hace con consultas puntuales a la API (rendimiento por URL desde su fecha de alta e inspección de URL) y su reporte `docs/audits/2026-11-guias-search-console.md`. No se agregó script al repo ni se tocó contenido; no se pide indexación manual todavía.
**Motivo:** las guías tienen entre 3 y 9 días y Search Console tarda en consolidar; con tan pocas impresiones no hay base para cambiar nada.
**Detalle:** la cuenta de servicio de `gsc.json` sí permite `urlInspection`. Cada inspección tarda ~2 min en serie: correr en paralelo. Siguiente medición sugerida: ~3 semanas, contra los términos de `seo/destinos-prioridad.md`.
**Estado:** Reemplazada por 2026-11-10 — Guías: indexación manual solo de las 3 viejas desconocidas; pausar la rutina diaria (la premisa "entre 3 y 9 días" era un error de fecha: las guías tienen entre 3 y 36 días; ver el reporte corregido)

## 2026-11-05 — Recuperar los cuerpos ES truncados de artículos migrados
**Decisión:** los 8 artículos ES con el cuerpo truncado en la migración (sin `chalten-patagonia-argentina`, que queda afuera) se recuperan así: jabalí y kuchen, de la copia de Wayback anterior a la migración; amanita, hongos de pino en escabeche, mermelada de rosa mosqueta y pino introducido, traduciendo su par EN; paxillus y viajar-patagonia solo si aparece una copia completa. Se deja el texto listo en `seo/articles/recuperados/` y un SQL a mano; nada se publica hasta que la usuaria lo corra.
**Motivo:** el reporte `docs/audits/2026-11-contenido-articulos.md` mostró que esos artículos estaban completos en WordPress y se perdieron en la migración. (Esta entrada se escribió al ejecutar la tarea: la decisión la tomó la usuaria en el pedido, pero no estaba registrada.)
**Detalle:** SQL en `seo/updates/2026-11-05-recuperar-cuerpos.sql` (6 UPDATE por `slug` + `language = 'es'`; `content` y `reading_time_min`). Las URLs de fotos se pasaron de `outdoorpatagonia.com/wp-content/uploads/` a `outdoorpatagonia.dreamhosters.com/wp-content/uploads/`, que es lo que guarda la base y lo que traduce `fixLegacyImages`. El `<script>` JSON-LD de FAQ no se repone (no debe haber scripts en el cuerpo); si se quiere, va por el render. Los 4 traducidos tienen su `.revision.md` con los datos a contrastar; conviene publicarlos después de revisarlos. Sin copia completa en Wayback ni par EN para paxillus y viajar-patagonia (solo existe la del 2026-07-15, ya truncada): por pedido de la usuaria se escribieron de nuevo con fuentes oficiales (ISP de Chile, Res. 754/2001, GBIF, DNU 366/2025, SAG, APN) y las guías propias del sitio; se sacó lo que no tenía fuente (hábitat «ideal» del hongo en Nothofagus; secciones de hitos, impacto y consejos de la guía de viaje). Entran en el mismo SQL, que pasó a 8 UPDATE.
**Estado:** Vigente

## 2026-11-05 — Auditoría de contenido de `articles`: solo lectura, sin arreglar todavía
**Decisión:** el diagnóstico de cuerpos incompletos y fotos perdidas se hace con un script de solo lectura (`scripts/audit_articles.py`) y su reporte (`docs/audits/2026-11-contenido-articulos.md`). No se corrige ningún artículo hasta decidir la fuente del texto.
**Motivo:** `/fauna/jabali-europeo` (ES) tenía 176 palabras y su par EN 1.830; la causa no se conoce y arreglar sin saberla puede repetir el problema.
**Detalle:** solo GET contra Supabase; mide palabras, H2/H3, secciones con menos de 40 palabras (sin contar el índice), `reading_time_min` guardado vs. calculado, relación con el par ES↔EN, fotos antes y después de un port de `fixLegacyImages`, y portada con fallback. El reporte separa lo medido de las hipótesis; lo que está debajo de la línea marcadora no lo regenera el script. Hallazgos: 9 ES con el cuerpo reducido a intro + índice + JSON-LD; `reading_time_min` y `updated_at` no discriminan la causa.
**Estado:** Vigente

## 2026-11-05 — Escalada: subsectores del acordeón arrancan cerrados
**Decisión:** en `/escalada/[sector]`, cada subsector arranca cerrado y se abre al tocarlo. Con filtros activos rige la misma regla (siguen cerrados salvo que se abran). Es un acordeón de uno solo: abrir un subsector cierra el que estaba abierto (pedido de la usuaria el mismo día).
**Motivo:** la página arrancaba con todas las vías desplegadas y era muy larga, sobre todo en mobile.
**Detalle:** `RoutesTable.tsx`: el estado pasó de `closed` (Set) a `opened` (la clave del abierto o `null`). El contenido ya no se desmonta: va en un `div` con `hidden`, así que las vías siguen en el HTML del servidor (rastreable por Google). `aria-expanded` y `aria-controls` en el botón. Datos, filtros y diseño de filas sin cambios.
**Estado:** Vigente

## 2026-11-04 — Formulario de contacto: Turnstile + filtro de lead-gen
**Decisión:** el formulario de contacto exige un token de Cloudflare Turnstile y descarta en silencio los mensajes que parecen lead-gen.
**Motivo:** el honeypot y el rate limit por email/IP no frenaban mensajes con emails rotativos (ultraleadgeneration.com, amazingleadgen.com, boostleadgen.com, freeb2bdata.org).
**Detalle:** `verifyTurnstile()` y `looksLikeSpam()` en `src/lib/antispam.ts`, usados por `submitContactForm`. Sin `TURNSTILE_SECRET_KEY`: en producción rechaza todo (falla cerrado); fuera de producción avisa por log y saltea. Sin `NEXT_PUBLIC_TURNSTILE_SITE_KEY` el widget no se renderiza. `looksLikeSpam` es true con dominio de la lista o que contenga "leadgen"/"b2bdata", 2 o más URLs, o frases en inglés de lead-gen (lead generation, guest post, backlinks, SEO services, business email list); responde `{ success: true }` sin guardar ni notificar. Riesgo conocido: una consulta legítima que diga "guest post" o "backlinks" se pierde sin aviso. Las listas se repiten en `scripts/list_spam_contact_messages.py`. `/en/contact` no tiene formulario (solo mailto), así que no lleva widget. Newsletter y `operator_applications` no se tocaron.
**Estado:** Vigente

## 2026-10-29 — Selector de idioma: sin par, quedarse en la página
**Decisión:** si una página no tiene par en el otro idioma, el selector no lleva a la home: la opción queda deshabilitada con el aviso "Esta página todavía no está en inglés / not yet available in Spanish". Se recuperan los pares ES ↔ EN de los artículos migrados de WordPress y todo hreflang incluye autorreferencia y x-default.
**Motivo:** de 113 URLs en inglés, solo 34 tienen par (auditoría 2026-10-29, punto 4). Mandar a la home hace perder al lector, y el tráfico en inglés es el de mayor RPM.
**Detalle:** reemplaza la parte de "sin par va a la home del otro idioma" de la decisión 2026-10-27 (Selector de idioma). Los pares siguen en src/lib/article-translations.ts (decisión 2026-10-22), revisados por la usuaria antes de cargarlos. Implementación (2026-10-30): todas las páginas con par usan `pageAlternates()` (`src/lib/hreflang.ts`); `x-default` va siempre a la versión en español. Los pares de WordPress se recuperaron por misma `cover_image_url` + categoría equivalente + misma fecha (la tabla no conserva datos de WPML); la lista revisada está en `seo/hreflang-pares.md`. No se declara hreflang hacia un artículo que redirige (guía, ficha o recursos descargables): por eso `red-berries-of-patagonia` queda sin par aunque su par ES se absorbió en `/flora/calafate`, que no es la misma página. Una ficha de catálogo tiene par solo si el artículo ES de su mismo slug tiene versión EN que apunta de vuelta. Categorías: mapa explícito `CATEGORY_PAIRS` en `src/lib/category.ts`; las que tienen sección propia (fauna, flora, gastronomía) se emparejan con la sección (`/fauna` ↔ `/en/category/fauna`). La opción sin par es un botón con `aria-disabled` y el aviso aparece al tocarla o pasar el mouse (no hay aviso al llegar a la home, porque ya no se manda ahí).
**Estado:** Vigente

## 2026-10-29 — AdSense: unidades manuales + Auto ads solo anchor/vignette
**Decisión:** los anuncios dentro del contenido pasan a unidades manuales con alto reservado (`AdSlot`). Auto ads queda solo para los formatos anchor y vignette, que la usuaria deja prendidos en el panel; el código de Auto ads no se toca.
**Motivo:** la auditoría del 2026-10-29 (punto 2) verificó que con Auto ads solos, al navegar con links internos (App Router), React reemplaza `<main>` y se lleva los anuncios: solo la página de entrada tenía anuncios en el contenido. Además, Auto ads insertaba anuncios sin espacio reservado y daba un CLS de 0,11 a 0,27 en los artículos.
**Detalle:** bloques del panel (uno por idioma, el idioma sale de la ruta `/en`) en `src/lib/ads.ts`; componente cliente `src/components/AdSlot.tsx` con `key={pathname}` en el `<ins>` (cada navegación monta uno nuevo y hace `adsbygoogle.push({})`). Distribución, máximo 3 por página y ninguno arriba de la portada: artículos (`ArticleLayout`) con un in-article después del 3.er párrafo de primer nivel (o del 2.º si es corto; `splitAfterParagraph` corta el HTML de la base sin romper etiquetas), multiplex al final y un lateral en el sidebar solo en desktop (en el celular no se monta el `<ins>`, para no pedir un anuncio de ancho 0); fichas de catálogo (parques, senderos, volcanes, termas, arqueología, escalada, gastronomía, fauna y flora) y guías con un in-article entre secciones y multiplex al final. En las guías el in-article va después de "Qué hacer", para no meterlo antes de los links de GetYourGuide. Alto reservado en el contenedor `.ad-slot` (in-article 280 px, multiplex 400 px, lateral 600 px, más la etiqueta "Publicidad"), no en el `<ins>`, porque AdSense pisa el estilo inline de los ancestros del `<ins>`. Si la unidad queda `unfilled`, el contenedor se oculta (`globals.css`). En localhost los `<ins>` llevan `data-adtest="on"`. 404, `/admin`, `/auth`, `/perfil`, legales y `/mapa` no tienen unidades porque no usan esas plantillas. Medido en local con `next start` (Lighthouse mobile simulado, mediana de 3 corridas, antes → después, sobre el mismo commit): Estrecho de Magallanes 10,3 → 9,7 s, hongos en escabeche 8,9 → 8,9 s, morillas 3,7 → 3,5 s (7 corridas), CLS 0 en todas. En localhost AdSense no llena los anuncios, así que el CLS real hay que medirlo en producción.
**Estado:** Vigente. Reemplaza a 2026-07-16 — AdSense: Auto ads + ads.txt (ads.txt sigue igual).

## 2026-10-29 — AdSense y GA cargan después de la página; YouTube con fachada
**Decisión:** el script de AdSense y `gtag.js` se cargan con `strategy="lazyOnload"`. Los iframes de YouTube de los artículos se reemplazan por una fachada que carga el reproductor al hacer clic.
**Motivo:** después del cambio de las portadas, en producción la foto seguía compitiendo con `adsbygoogle.js` (56 KB) y `gtag.js` (197 KB), que Next precarga en el `<head>` con `afterInteractive`, y en el artículo del Estrecho de Magallanes con el iframe de YouTube (~1 MB). 129 artículos tienen al menos un video.
**Detalle:** sigue siendo Auto ads (la decisión del 2026-07-16 no cambia): los anuncios aparecen unos segundos más tarde. El init de GA4 (`dataLayer` + `config`) sigue con `afterInteractive`, así que los eventos quedan en cola hasta que llega `gtag.js`. Costo aceptado: si alguien se va antes de que termine de cargar la página, GA no registra la visita. La fachada la arma `fixWpLazyLoad` (`src/lib/utils.ts`) en el HTML del artículo: un `<a>` a `youtube.com/watch` con la miniatura `i.ytimg.com/vi/<id>/hqdefault.jpg` (lazy) y estilos inline, porque el `.wp-block-embed__wrapper` de WordPress ya da el 16:9 y las reglas de `img` de `.article-body` llevan `!important`. Sin JS, o con Ctrl/Cmd, abre YouTube. Al hacer clic, `src/components/YouTubeFacades.tsx` (montado en el layout, con un listener delegado) la cambia por el iframe de `youtube-nocookie.com` con `autoplay=1`. No se tocaron `ArticleLayout.tsx` ni `globals.css`, que estaba editando en paralelo la sesión de las unidades de AdSense.
**Estado:** Vigente

## 2026-10-29 — Fotos de portada: tamaño por host y sin pantalla de carga global
**Decisión:** se saca `src/app/loading.tsx` de la raíz y las fotos de portada se sirven en el tamaño de la pantalla, con el servicio de redimensionado de cada host, no con `next/image`.
**Motivo:** la auditoría del 2026-10-29 midió un LCP mobile de 10 a 13 s. El `loading.tsx` de la raíz tapaba todas las páginas con el logo mientras llegaba el stream, retrasaba el pedido de la foto y hacía que `notFound()` devolviera 200 + `noindex` (el status ya había salido). Las portadas se pedían sin prioridad y en tamaño original (las de Wikimedia, hasta 1,7 MB).
**Detalle:** `src/lib/responsive-image.ts` arma el `srcset`: Supabase Storage con transformaciones de imagen (`/render/image/`, WebP, quality 70; Supabase cobra por foto original transformada al mes, unos US$ 5 cada 1.000 después de las 100 incluidas; con unas 400 portadas, ~US$ 1–2 por mes), miniaturas de anchos estándar de Wikimedia (500, 960, 1280 y 1920: otros anchos dan 400; nunca más anchas que el original si se conoce), `medium`/`large` de iNaturalist y el parámetro `w` de Pexels. Un host desconocido queda con la URL original. Se descartó `next/image` para no sumar el costo de optimización de imágenes de Vercel ni el riesgo de que un host no listado en `remotePatterns` rompa la página. `DetailHero` recibe `originalWidth` (Wikipedia lo informa) y precarga la foto con `preload()` de `react-dom`; el hero de la home usa `sizes` de 150vw en el celular porque la foto se recorta a lo alto. React precarga solo las `<img>` que no son `loading="lazy"`, por eso el logo del footer, el del modo oscuro y las miniaturas del StatusBoard pasaron a diferidas. Se borró `wikipediaImageAt` (lo reemplaza el helper). `.claude/launch.json` suma la config `start` (build de producción en el puerto 3007) para probar status codes y Lighthouse en local.
**Estado:** Vigente

## 2026-10-29 — Las auditorías van en `docs/audits/`
**Decisión:** los reportes de auditoría se guardan en `docs/audits/AAAA-MM-tema.md`, con un cuadro por punto (estado, evidencia, impacto y fix) ordenado por prioridad. STATUS solo remite al reporte.
**Motivo:** la usuaria pidió la auditoría de crecimiento en esa ruta. Un reporte largo no entra en STATUS y no es una decisión.
**Detalle:** primera: `docs/audits/2026-10-crecimiento.md` (solo lectura, sin cambios de código). Los fixes que tocan decisiones vigentes (Auto ads del 2026-07-16, el idioma calculado en el layout) quedan para que la usuaria los apruebe; están en la sección 6 del reporte.
**Estado:** Vigente

## 2026-10-28 — Aprobar contenido no pasa por archivos compartidos
**Decisión:** publicar contenido desde `/admin/agentes` sigue siendo mergear un PR, pero cada pieza de contenido es un archivo propio y los PR de contenido no tocan `docs/STATUS.md`, `docs/DECISIONS.md` ni `src/data/novedades.ts`. Esos tres quedan solo para cambios de código.
**Motivo:** cada aprobación era un PR que tocaba archivos compartidos y los PR pendientes quedaban con merge conflicts (el #15, Coyhaique, chocaba en STATUS). Una guía tocaba siempre el final del array de `destinos/catalog.ts`, `destinos/redirects.ts`, STATUS, novedades y los `relacionados` de parques, termas, volcanes y gastronomía.
**Detalle:** se descartó pasar el contenido a Supabase (borrador → publicado, sin PR): las guías son objetos tipados de ~370 líneas conectados con los demás catálogos, que también son estáticos, y migrarlas implicaba rehacer páginas, sitemap, buscador, relacionados, home y destino del día, más una migración manual. Queda como regla: el repo es para código; si un contenido sigue en archivos, va uno por pieza y sin índices editados a mano. Implementación: una guía es `src/lib/destinos/guias/<slug>.ts` (con `prioridad` = su número en `seo/destinos-prioridad.md`, que ordena los listados y la rotación del destino del día) y sus redirecciones van en `src/lib/destinos/legacy/<slug>.ts`. `scripts/gen-destinos.mjs` arma los índices (`*.generated.ts`, no versionados) en `predev` y `prebuild`. La vuelta de los relacionados desde las guías se calcula sola (`conGuiasQueLaListan`), así una guía no edita otros catálogos. El panel publica con squash y reintenta si main acaba de cambiar (GitHub responde 405 cuando se publican varios seguidos), avisa claro si un PR tiene conflictos y borra la rama al publicar o al descartar. No se actualiza la rama contra main antes de mergear: el squash ya se arma contra el main de ese momento. Reglas: `CLAUDE.md` (Workflow) y `.claude/rules/destinos.md`; prompts de las rutinas en `~/.claude/scheduled-tasks/`.
**Estado:** Vigente

## 2026-10-27 — Título del hero: destino del día con clima en vivo
**Decisión:** el título fijo de la home se reemplaza por un "destino del día". Rota cada día entre las guías publicadas y muestra el clima actual de ese lugar, con un botón a la guía. Igual en ES y EN.
**Motivo:** la usuaria quería un título que cambie todos los días. De las opciones (destino, especie o cielo del día), es la única que lleva tráfico a las guías, que es donde está la monetización (GetYourGuide).
**Detalle:** la rotación sale del día del año (hora de Argentina) sobre DESTINOS_CATALOG, así que cada guía nueva entra sola. El clima viene de Open-Meteo (fetchWeatherForLocation). Si la API falla, el título queda sin el dato del clima. El <title> y la description de la home no cambian. Implementación (2026-10-28): `getDestinoDelDia()` y `getDayOfYearAR()` en `src/lib/dailyContent.ts` (cambia a medianoche de Argentina, no UTC). `Hero.tsx`: `h1` "Hoy en {destino}: X °C, viento de Y km/h" / "Today in {destino}: X °C (Y °F), Z km/h winds" (en inglés, " y " del nombre pasa a " and "), con espacios duros entre número y unidad; debajo el `subtitulo` de la guía y "Ver la guía" / "See the guide" como botón principal (mapa y planear pasan a botón con borde). El clima es la misma llamada que la guía (mismo caché de 1 h). Fondo: la portada de Wikipedia de la guía, con su crédito, pedida como miniatura de 1920 px (`wikipediaImageAt`); si el original mide menos de 1200 px de ancho (El Calafate, Punta Arenas, Pucón y Chiloé tienen portadas chicas o montajes), sigue la foto de iNaturalist. El crédito de la foto ahora se ve también en el celular. En inglés, el dato del día (que también sale de las guías) se corre un día para no repetir el destino del título; el dato del día también pasó a la fecha de Argentina.
**Estado:** Vigente

## 2026-10-28 — Las rutinas de SEO/CTR y newsletter vuelven como tareas locales
**Decisión:** la auditoría SEO/CTR y el borrador del newsletter se recrean como tareas programadas locales de la app de escritorio (lunes 09:30 y 10:00), igual que `guia-destino-diaria`. La de CTR abre PR; la del newsletter es de solo lectura.
**Motivo:** las rutinas en la nube ya no existían (la lista de `RemoteTrigger` está vacía) y la de guías funciona bien como tarea local. La usuaria pidió recrearlas.
**Detalle:** prompts en `~/.claude/scheduled-tasks/auditoria-ctr-semanal/` y `borrador-newsletter-semanal/`, adaptados de los viejos a las reglas actuales (`CLAUDE.md`, `.claude/rules/`). Search Console se lee con la cuenta de servicio local (`GSC_SERVICE_ACCOUNT_FILE`), probada el 2026-10-28. Cambio respecto de la rutina vieja: los títulos de artículos de Supabase ya no quedan solo como propuesta en el PR, sino en un SQL de `seo/updates/` para correr a mano. Las propuestas del PR #6 para 6 artículos (ciervo colorado, liebre europea, tero, monito del monte, loica, estrecho de Magallanes) nunca se aplicaron. La rutina las va a volver a tomar porque siguen con CTR bajo.
**Estado:** Vigente

## 2026-10-27 — La home en inglés es la misma que la de español
**Decisión:** /en usa la misma estructura y los mismos componentes que la home en español, con los textos en inglés. Las secciones sin versión en inglés llevan a la página en español con el nombre traducido, igual que el header. Al final se suman los últimos artículos en inglés.
**Motivo:** la home en inglés se veía como otro sitio. Desde que el header en inglés enlaza a las secciones en español, ya no hace falta limitarla a lo que existe en inglés.
**Detalle:** los componentes de la home reciben `lang`. Lo que solo existe en español y no tiene sentido traducir (por ejemplo, las publicaciones de /ahora) no se muestra en inglés. Implementación (2026-10-28): `Hero`, `TopicCard`, `EscaladaSection`, `StatusBoard` (y sus secciones), `EstadoCTA` y `OzoneSection` reciben `lang`, con español por defecto (`/estado` y `/astronomia` no cambian). Las tarjetas de tema salen de `src/lib/home-topics.ts`: cada tarjeta suma descripción y color a un item del menú, y nombre, ícono y link salen de `src/lib/nav-items.ts`, adonde pasaron `EXPLORE_ITEMS`, `PLAN_ITEMS` y el nuevo `TOOL_ITEMS` (Mapa, Operadores) desde `HeaderShell.tsx`. En cada idioma se ordenan por nombre, como el menú. Hero: se tradujeron el badge, la bajada, los botones, el dato del día y el crédito; el `h1` en inglés es la traducción literal del actual (el título nuevo se define aparte). El dato del día en inglés sale de la intro de las guías de destino, porque parques y senderos solo tienen texto en español. iNaturalist recibe `locale` para dar los nombres comunes en inglés. `wmoToCondition` y `getMoonData` aceptan `lang` (la condición en inglés que tenía `DestinoGuide` pasó a `openmeteo.ts`). Los links de /en a páginas en español usan `SiteLink` (`<a>` con carga completa, por la trampa del layout de CLAUDE.md). Los temas por categoría de artículos en inglés (`/en/category/*`) dejaron de estar en la home.
**Estado:** Vigente. Reemplaza a 2026-10-22 — Home en inglés con el diseño del sitio.

## 2026-10-27 — /mapa a pantalla completa, sin footer
**Decisión:** `/mapa` ocupa exactamente el viewport: header con su alto real arriba y el mapa llenando el resto, sin footer. En mobile no se ve el hero (el `h1` queda con `sr-only`). Con la ficha de un punto abierta, los controles quedan debajo del backdrop.
**Motivo:** en mobile el mapa era `fixed` con `top: 8rem`: por el hueco se veían el hero y el footer, la página scrolleaba y los controles de capas y zoom (z-1000) tapaban la ficha (z-800).
**Detalle:** el alto sale de CSS y no de medir el header: `body:has([data-map-fullscreen])` pasa a `height: 100dvh` + `overflow: hidden` y `main` a flex columna (`globals.css`); `MapPageClient` lleva el atributo. Así funciona también al llegar con `<Link>`, donde el layout no se vuelve a renderizar. Por el mismo motivo el footer se oculta con `HideOnPaths` (componente cliente con `usePathname`) y no leyendo `x-pathname` en el layout. El contenedor del mapa tiene `isolate` (los z-index de Leaflet, hasta 1000, quedan adentro y no pasan por encima del header ni de la ficha) y `overflow-hidden` (el bottom sheet cerrado, con `translate-y-full`, agregaba 23px de scroll). Capas: controles z-10, backdrop y panel desktop z-20, bottom sheet z-30. Zoom y capas suman `env(safe-area-inset-*)`. Desktop no cambia: hero compacto, panel lateral y controles en el mismo lugar.
**Estado:** Vigente

## 2026-10-27 — Selector de idioma en el header
**Decisión:** el header muestra ES | EN en todas las páginas. Lleva al par de la página actual (el mismo que su hreflang). Si no hay par, lleva a la home del otro idioma.
**Motivo:** hoy solo se puede cambiar de idioma desde el sidebar de los artículos. El resto del sitio no tiene forma de llegar a la otra versión.
**Detalle:** se reutiliza src/components/LangToggle.tsx. El par sale de la misma fuente que alternates.languages (incluye article-translations.ts y destinos ↔ /en/guides). Implementación: `src/lib/lang-alternate.ts` no tiene mapa propio; lee en el navegador el `<link rel="alternate" hreflang>` que ya renderiza la metadata de la página (y lo vuelve a leer en cada navegación, porque la metadata se streamea). Sin par, va a `/en#sin-traduccion` o `/#sin-traduccion`, y `LangFallbackNotice` muestra un aviso cerrable debajo del header. Excepción: en `/categoria/*` y `/en/category/*` se ignora el hreflang porque apunta a URLs que dan 404 (ver STATUS); el hreflang de categorías no se tocó. El link al otro idioma es un `<a>` (carga completa) y no un `<Link>`, porque el layout toma el idioma de la ruta en el servidor y una navegación del cliente dejaba header y footer en el idioma anterior. Se sumó el hreflang `en` que faltaba en `/`, `/contacto`, `/privacidad` y `/terminos` (las versiones en inglés ya apuntaban a ellas). El link "Read in English" del sidebar de los artículos se queda, pero también pasa a `<a>` (`ArticleLayout.tsx`), por el mismo motivo.
**Estado:** Reemplazada en parte por 2026-10-29 — Selector de idioma: sin par, quedarse en la página (lo de sin par a la home y la excepción de categorías)

## 2026-10-27 — Se restaura /recursos-viaje-patagonia
**Decisión:** vuelve la página de recursos en español, como par de /en/resources-traveling-patagonia.
**Motivo:** el footer la linkea y el hreflang de la versión en inglés apunta a ella. Hoy da 404. El borrado del 19/06 dejó la versión en inglés sin par.
**Detalle:** se toma de la historia de git (276e364^) y se adapta al diseño actual (PageHero). Los links son solo de organismos o sitios oficiales. Los links y textos de las dos páginas salen de un solo archivo (`src/lib/recursos.ts`, renderizado por `src/components/TravelResources.tsx`), así ES y EN no se desalinean. Criterio aplicado: para información (parques, clima, turismo, emergencias), solo organismos; para herramientas (Waze, Maps.me, iNaturalist, Wikiloc, Ruta 0) y la Guía Esqala, su sitio propio. Se sacaron Visit Chile (sitio comercial de tours; en su lugar va chile.travel, el oficial) y Comarca Una (guía privada, sin respaldo oficial a la vista). Gendarmería pasa a `argentina.gob.ar/gendarmeria` porque `gendarmeria.gob.ar` no responde. `patagonia-chile.com` se queda: es sitio de Sernatur.
**Estado:** Vigente

## 2026-10-22 — Guía de Punta Arenas: alcance y datos que no se publican
**Decisión:** la guía #7 se publica como `/destinos/punta-arenas` y `/en/guides/punta-arenas`. No se redirige ningún artículo viejo (no hay ninguno de Punta Arenas; el del Estrecho de Magallanes es de historia y sigue vivo). Los parques Alberto de Agostini y Cabo de Hornos suman el campo `relacionados` hacia la guía.
**Motivo:** no hay artículos que compitan con la guía. Pali Aike, la Reserva Nacional Magallanes y el Monumento Natural Los Pingüinos no tienen página en `parques`, así que quedan dentro de la guía.
**Detalle:** decidido por la rutina diaria sin supervisión; revisable en el PR. No se publican: precios de entradas ni del ferry, la pingüinera de Seno Otway (sin fuente oficial), la duración del cruce a Porvenir, ni los meses exactos de la temporada de ballenas. Fuerte Bulnes figura a 58 km (Consejo de Monumentos Nacionales); Sernatur dice 52 km. El Museo Regional de Magallanes se menciona como cerrado por restauración (Serpat, diciembre de 2025).
**Estado:** Vigente

## 2026-10-22 — Footer en inglés en las páginas /en
**Decisión:** en las páginas `/en` el footer se muestra en inglés. Los links van a la versión en inglés cuando existe (sobre nosotros, contacto, privacidad, términos, recursos de viaje, guías) y a la de español cuando no (mapa, astronomía, operadores, novedades). "Artículos" lleva a `/en`, que lista los últimos artículos, porque no hay índice de artículos en inglés.
**Motivo:** la usuaria lo pidió, siguiendo con el header.
**Detalle:** `src/components/Footer.tsx` (recibe `lang` desde `layout.tsx`), `NewsletterForm` y `subscribeNewsletter` (los errores se traducen según un campo oculto `lang`). En la columna Explorar del inglés, "Arqueología" se cambió por las guías de viaje, que sí tienen versión en inglés. Los suscriptores siguen sin idioma guardado (ver STATUS).
**Estado:** Vigente

## 2026-10-22 — Header en inglés en las páginas /en
**Decisión:** en las páginas `/en` el header y el buscador se muestran en inglés. Las secciones del menú que no tienen versión en inglés llevan igual a la página en español (con el nombre traducido); Destinos lleva a `/en/guides`.
**Motivo:** la usuaria lo pidió: el menú en español en las páginas en inglés no tenía sentido para ese lector.
**Detalle:** `src/components/HeaderShell.tsx` pasó a una sola lista de secciones (`EXPLORE_ITEMS`, `PLAN_ITEMS`) con el texto en los dos idiomas, que usan desktop y mobile (antes estaban duplicadas). En inglés se ordenan por el nombre en inglés. `SearchOverlay` y `DarkModeToggle` reciben `lang`. El link al mapa en inglés apuntaba a `/en/mapa`, que no existe (404): ahora va a `/mapa`. El footer no se tocó.
**Estado:** Vigente

## 2026-10-22 — Home en inglés con el diseño del sitio
**Decisión:** `/en` deja de ser un listado de blog y se arma como la home en español con lo que existe en inglés: `PageHero`, "Explore by topic" con las categorías de los artículos en inglés (`/en/category/*`), el bloque de guías de viaje y los últimos 12 artículos con `ArticleTile`.
**Motivo:** la usuaria pidió pasar también la home en inglés al diseño del sitio. La home en español usa secciones que solo existen en español (hero con datos del día, estado en vivo, escalada), así que no se tradujo tal cual.
**Detalle:** las tarjetas de tema salieron a `src/components/home/TopicCard.tsx` (las usan las dos homes) y `DestinosSection` recibe `lang`. "Sin categorizar" no aparece como tema. Los temas se ordenan por cantidad de artículos y no cuentan los que redirigen a una guía. `ArticleCard` se borró porque ya no lo usaba nadie. El header del sitio sigue en español en las páginas en inglés (no se tocó).
**Estado:** Reemplazada por 2026-10-27 — La home en inglés es la misma que la de español

## 2026-10-22 — Los artículos se ven como el resto del sitio
**Decisión:** la página de artículo deja el formato de blog (badge, título suelto, portada en el cuerpo) y usa el de las fichas de catálogo: `DetailHero` con la portada, columna principal con el texto y sidebar con datos (categoría, fecha, lectura), idioma y tags. Los listados de artículos usan `ArticleTile`, la tarjeta compacta de los catálogos, en lugar de `ArticleCard`.
**Motivo:** la usuaria pidió que todo se vea como el sitio: con "una sola página por temática", los artículos quedaban debajo del catálogo con un estilo de blog que no combinaba.
**Detalle:** `src/components/ArticleLayout.tsx` (lo usan las cuatro rutas de artículos) y `src/components/ArticleTile.tsx` (bloque de las secciones, `/categoria`, `/en/category` y `/articulos`). En los artículos migrados no se muestra el excerpt: es el corte automático de WordPress y repite el primer párrafo. El aviso de "artículo del sitio anterior" pasó abajo del hero porque los botones fijos de `HeroActions` lo tapaban. `DetailHero`: alto mínimo en vez de fijo (los títulos de artículo son largos) y crédito de foto debajo del título en celular. `ArticleCard` queda solo en la home en inglés.
**Estado:** Vigente

## 2026-10-22 — Una sola página por temática
**Decisión:** las categorías de artículos que tienen sección propia se muestran dentro de esa sección (catálogo arriba y artículos del blog abajo), y /categoria/{slug} redirige con 301 a la sección. Las categorías sin sección, y todas las de /en/category/, se quedan en su URL con el mismo diseño que las secciones.
**Motivo:** convivían dos páginas por temática: la sección con catálogo (la que enlaza el menú) y un listado genérico de artículos al que solo se llegaba desde la etiqueta de categoría. Eso partía el contenido, dejaba los artículos sin enlaces desde las secciones y se veía distinto al resto del sitio.
**Detalle:** generaliza lo que ya se hizo con gastronomía (redirect en proxy.ts, categoryHref, exclusión en el sitemap). El emparejamiento categoría → sección vive en un solo lugar (src/lib/category.ts). Solo entran las coincidencias exactas de slug; las dudosas quedan pendientes en STATUS. Las URLs de los artículos no cambian. Implementación: entraron fauna, flora y gastronomía. El bloque "Artículos" (`src/components/SectionArticles.tsx`) deja afuera los artículos con el mismo slug que una ficha del catálogo (la ruta muestra la ficha, no el artículo), así que en gastronomía no aparece: sus 9 artículos ES son fichas. También deja afuera los que redirigen; esos 301 (guías y fichas, como frutos rojos → calafate) pasaron a `src/lib/article-redirects.ts`, que leen proxy.ts, el sitemap, las secciones y las páginas de categoría. El sitemap dejó de listar artículos con la misma URL que una ficha (antes solo se hacía con gastronomía). Con barra final, `/categoria/flora/` hace 308 (Next) y después el 301. Encabezado de las categorías: `PageHero`, con `CollectionPage` en JSON-LD.
**Estado:** Vigente

## 2026-10-22 — Las tarjetas de artículo son links reales
**Decisión:** Toda tarjeta que lleve a un artículo usa <a href> (next/link) para navegar. No se usa onClick + router.push.
**Motivo:** Google solo sigue enlaces <a href>. Con el div clickeable, las páginas de categoría y los listados no le pasaban enlaces internos a los artículos.
**Detalle:** El link de categoría que va adentro de la tarjeta no puede quedar anidado dentro de otro <a>. Se resuelve con el patrón de link estirado (stretched link). Aplicado en `src/components/ArticleCard.tsx`, que pasó a server component; al 2026-10-22 ningún otro componente de tarjeta navega con `router.push` (solo el Enter del buscador, `SearchOverlay.tsx`).
**Estado:** Vigente

## 2026-10-22 — Tulipanes de Trevelin: artículo nuevo en `articles` (flora), sin sección propia
**Decisión:** el campo de tulipanes de Trevelin se publica como dos filas nuevas de `articles` (categoría `Flora`): `/flora/tulipanes-trevelin` y `/en/flora/trevelin-tulip-fields`. Slugs sin año; el año va solo en el texto ("temporada 2026"). Datos solo de la página oficial de entradas de Tulipanes Patagonia (temporada estimada 7/10 al 7/11/2026, $45.000 por persona, pago en el lugar, sin reserva, RN 259 km 50). Sin sección ni catálogo nuevo y sin tocar el nav.
**Motivo:** búsqueda de temporada con fecha límite (termina el 7/11). El horario, la gratuidad para menores, la cantidad de bulbos y las novedades de la temporada solo salieron en la prensa, así que no van.
**Detalle:** primer artículo creado directo en la tabla (hasta ahora todas las filas venían de WordPress). Se carga con `scripts/upsert_articles.py` (upsert por `slug, language`, idempotente) desde `seo/articles/` (JSON con los campos + un HTML por idioma); se eligió el script en vez de un SQL porque el cuerpo es HTML largo y se edita mejor en archivo. El FAQPage JSON-LD va dentro del contenido, como en los artículos de WordPress (el script lo arma desde `<section class="faq">`). La portada es "Campo de Tulipanes.jpg" de Polarcito (CC BY-SA 4.0) en `wp-uploads/wikimedia/`, con el crédito en `src/data/cover-fallbacks.ts` (`cover_image_url` queda vacío). El link en el tip "Visitar Trevelin en primavera" de los galeses se hizo con `seo/updates/2026-10-22-galeses-link-tulipanes.sql` (ya aplicado por la API). Ese tip sigue diciendo "mediados a finales de octubre": no se tocó.
**Estado:** Vigente

## 2026-10-22 — Pares ES ↔ EN de artículos con slug distinto
**Decisión:** los artículos cuyo slug cambia según el idioma se emparejan en `src/lib/article-translations.ts`. Las rutas de artículos (`[slug]/[article]`, `en/[slug]/[article]` y los artículos de `flora/[especie]`) lo usan para el hreflang y el botón de idioma. Arranca con tulipanes y lupinos.
**Motivo:** `getAltLang` solo busca el mismo slug en el otro idioma, así que los pares con slug distinto quedaban sin hreflang (el de lupinos, que se tomó como antecedente, no tenía). Además, `flora/[especie]` no emitía hreflang en la metadata de sus artículos.
**Detalle:** un mapa en código y no una columna nueva para no sumar una migración manual. `fauna/[especie]` no se tocó. Los demás pares de WordPress con slug distinto siguen sin emparejar (ver STATUS → Próximo).
**Estado:** Vigente

## 2026-10-21 — Guía de Puerto Madryn + Península Valdés y entrada de "Destinos" al nav
**Decisión:** la guía #6 se publica como `/destinos/puerto-madryn` y `/en/guides/puerto-madryn`, con Península Valdés en el nombre y el contenido. Con ella, "Destinos" entra al menú Explorar (desktop y mobile), a las tarjetas "Explorá por tema" y a un bloque propio en la home (`src/components/home/DestinosSection.tsx`). No se redirige ningún artículo viejo.
**Motivo:** Puerto Madryn es la ciudad base (alojamiento, aeropuerto, excursiones); Península Valdés no tiene página en `parques` y queda dentro de la guía. Los artículos viejos relacionados (excursión de crías de lobos marinos, Punta Tombo, galeses, fauna) responden a búsquedas puntuales que la guía no reemplaza, igual que los de campings de El Chaltén. El nav y la home siguen la regla de la 6ª guía de `.claude/rules/destinos.md`.
**Detalle:** decidido por la rutina diaria sin supervisión; revisable en el PR. La guía no publica montos de la entrada a la península (cambian por resolución), ni población, ni la distancia al aeropuerto de Trelew. Fauna no tiene campo `relacionados`, así que la simetría solo se hizo con la torta galesa.
**Estado:** Vigente

## 2026-10-20 — Guía de El Chaltén: qué artículos viejos se redirigen
**Decisión:** solo las guías generales viejas de El Chaltén (`/lugares/chalten-patagonia-argentina` y `/en/destinations/el-chalten-patagonia-argentina`) pasan con 301 a `/destinos/el-chalten`. Los artículos de campings (ES y EN) siguen vivos.
**Motivo:** los de campings responden a otra búsqueda (dónde acampar) que la guía no cubre; redirigirlos perdería ese tráfico.
**Detalle:** `src/lib/destinos/redirects.ts`. La guía no publica la población: la cifra del censo 2022 no se pudo confirmar en el INDEC y la de INPROTUR (1.627) es del censo 2010.
**Estado:** Vigente

## 2026-10-19 — Guía #4 con slug `puerto-natales`, no `torres-del-paine`
**Decisión:** la guía #4 de `seo/destinos-prioridad.md` (Torres del Paine + Puerto Natales) se publica como `/destinos/puerto-natales` y `/en/guides/puerto-natales`, con "Torres del Paine" en el título y el contenido. Los artículos viejos `/lugares/torres-del-paine-patagonia` y `/en/destinations/torres-del-paine-patagonia` van con 301 a esa guía.
**Motivo:** `/parques/torres-del-paine` ya apunta a "Torres del Paine" como parque; la guía apunta a la intención de viaje (qué hacer, cómo llegar, cuántos días) desde la ciudad base, y así no compiten dos páginas con el mismo nombre. Los artículos viejos se redirigen como el del Perito Moreno a la guía de El Calafate.
**Detalle:** decidido por la rutina diaria sin supervisión; revisable en el PR. Archivos: `src/lib/destinos/catalog.ts`, `src/lib/destinos/redirects.ts`. Alternativa descartada: redirigir los artículos viejos a `/parques/torres-del-paine`.
**Estado:** Vigente

## 2026-10-10 — Code hace commit y push al terminar cada tarea
**Decisión:** al cerrar cada tarea, Code commitea en main con los docs actualizados y pushea.
**Motivo:** el Proyecto del chat sincroniza desde GitHub; sin push, el chat no ve el estado ni las decisiones nuevas. Flujo: chat decide → Code implementa → actualiza docs → commit + push → sincronizo el chat.
**Detalle:** reemplaza a "commit sin push" (2026-09-24). Vercel deploya solo al pushear a main.
**Estado:** Vigente

## 2026-10-10 — Code commitea, la usuaria pushea
**Decisión:** al cerrar una tarea, Code hace commit en `main` (sin rama ni PR) y la usuaria hace el push. Las rutinas en la nube siguen abriendo PR.
**Motivo:** la usuaria lo confirmó en la auditoría del contexto. Así queda la regla del 2026-09-24, que el workflow de 2026-10-07 había cambiado sin querer a "commit y push".
**Detalle:** `CLAUDE.md` → Workflow, paso 5.
**Estado:** Reemplazada por 2026-10-10 — Code hace commit y push

## 2026-10-07 — Contexto compartido entre el chat y Code
**Decisión:** el repo es la única fuente de verdad. `CLAUDE.md` es el archivo real con lo general, los flujos temáticos van a `.claude/rules/`, y el estado y las decisiones a `docs/STATUS.md` y `docs/DECISIONS.md`. `AGENTS.md` queda como una línea que remite a `CLAUDE.md`.
**Motivo:** el Proyecto del chat sincroniza desde GitHub solo `CLAUDE.md`, `docs/` y `.claude/rules/`. Antes, `CLAUDE.md` era `@AGENTS.md` y el chat no veía nada.
**Detalle:** el flujo es: el chat decide → Code implementa → Code actualiza los docs → commit y push → se sincroniza el chat. El contenido de `AGENTS.md` se movió casi textual. Lo que era estado (foco actual, rutina) pasó a STATUS y a esta lista. El 2026-10-10 se auditó contra el código y se pasaron acá las decisiones que estaban solo en la memoria de Code.
**Estado:** Vigente (el push: ver 2026-10-10 — Code hace commit y push)

## 2026-10-03 — Escalada: solo datos con fuente, cargados desde guías por zona
**Decisión:** los sectores de escalada se cargan vía por vía desde guías publicadas, con crédito visible a la guía. Lo que no tiene fuente no se carga.
**Motivo:** los 11 sectores originales (Fitz Roy, Cerro Torre, Piedra Parada, etc.) tenían datos sin fuente. Además, se quiere apoyar a quienes hacen las guías (Esqala, de Esquel).
**Detalle:** `.claude/rules/escalada.md`. Primera zona: Esquel (guía Esqala v1.1, 2021).
**Estado:** Vigente

## 2026-10-02 — Artículos viejos de un destino → 301 a su guía
**Decisión:** cuando sale la guía de un destino, los artículos viejos sobre ese destino redirigen con 301 a la guía y salen del sitemap (`LEGACY_TO_GUIDE`).
**Motivo:** que el sitio no compita consigo mismo por las mismas búsquedas.
**Detalle:** `src/lib/destinos/redirects.ts` + `src/proxy.ts`.
**Estado:** Vigente

## 2026-10-02 — "Destinos" entra al nav con la 6ª guía
**Decisión:** "Destinos" se suma al menú y a la home en el mismo cambio que agrega la 6ª guía.
**Motivo:** es la regla de masa crítica (ver 2026-07-13) aplicada a destinos.
**Estado:** Vigente

## 2026-10-01 — Guías de viaje por destino = prioridad #1 de contenido
**Decisión:** el foco de contenido pasa a ser las guías por destino, en ES y EN, en el orden de `seo/destinos-prioridad.md`. Las produce una rutina semanal por PR.
**Motivo:** las búsquedas de viaje y destinos tenían unas 3.200 impresiones en 90 días, contra 39.000 de fauna. El sitio casi no competía en el tema con más volumen y mejor monetización (GetYourGuide + AdSense). Además, el clima en vivo que ya tenía el sitio es una ventaja frente a un blog común.
**Detalle:** la primera guía fue Ushuaia (2026-10-01), la segunda El Calafate (2026-10-03) y la tercera Bariloche. Cómo se arma una guía: `.claude/rules/destinos.md`. Fauna y flora quedan como contenido de soporte (relacionados). En inglés se usa `/en/guides/` porque `/en/destinations/` choca con una categoría de artículos viejos. Ese mismo día se activó `max-image-preview:large` para Google Discover.
**Estado:** Vigente

## 2026-09-30 — Amazon dado de baja como afiliado
**Decisión:** se sacan todos los links de Amazon. GetYourGuide queda como único afiliado activo.
**Motivo:** el 2026-09-24 Amazon cerró la cuenta de afiliados (`outdoorpata0b-20`) por no llegar a 3 ventas calificadas en 180 días. Sin tráfico de compra no tiene sentido volver a aplicar.
**Detalle:** commit `f83e82a` (ProductosRecomendados, `amazon.ts` y el equipo del planificador y de senderos, ahora sin link).
**Estado:** Vigente

## 2026-09-30 — Títulos SEO nunca en formato pregunta
**Decisión:** los `seo_title` y `metaTitle` arrancan con la keyword principal. No se usan títulos-pregunta ni se pone la marca en `title`.
**Motivo:** 151 artículos migrados de WordPress tenían títulos-pregunta: 38.761 impresiones y 88 clics en 90 días (CTR 0,23 %).
**Detalle:** se reescribieron con `seo/updates/2026-09-30-titulos-articulos.sql` (corrido a mano en el SQL Editor). La marca duplicada se sacó de unos 30 títulos (commit `d5feb04`). Regla en `.claude/rules/seo-geo.md`. Medir el CTR a fines de octubre de 2026.
**Estado:** Vigente

## 2026-09-29 — Novedades se actualizan solas en cada cambio visible
**Decisión:** Code actualiza `src/data/novedades.ts` al terminar cualquier tarea con cambios que ve el lector, en el mismo commit y sin que se lo pidan.
**Motivo:** novedades llevaba 3 meses atrasada: desde la 1.4 de julio había 61 commits sin registrar.
**Detalle:** `.claude/rules/novedades.md`.
**Estado:** Vigente

## 2026-09-29 — Los PR de las rutinas se publican desde `/admin/agentes`
**Decisión:** las rutinas abren PR y la usuaria los publica o descarta desde `/admin/agentes`, sin entrar a GitHub.
**Motivo:** la usuaria no quiere entrar a GitHub a mergear. El auto-merge y el push directo a `main` desde la rutina los bloquea el clasificador (merge sin revisión), salvo pedido explícito.
**Detalle:** `src/lib/agentes/github.ts`, con `GITHUB_TOKEN` fine-grained (contents + pull requests). Las rutinas usan la Claude GitHub App (instalada el 2026-09-26) y Search Console con la credencial "GCP access token" del entorno cloud (`GSC_AUTH=proxy`), no con una variable de entorno visible.
**Estado:** Vigente

## 2026-09-24 — Code commitea en main, sin PR
**Decisión:** el trabajo local de Code va en commit directo a `main`, sin rama ni PR. El push lo hace la usuaria.
**Motivo:** la usuaria lo pidió después de que se abrieran los PR #1 y #2 desde sesiones locales.
**Estado:** Reemplazada por 2026-10-10 — Code hace commit y push

## 2026-09-14 — Newsletter propio en Supabase + Resend
**Decisión:** se deja MailerLite y la lista pasa a la tabla `subscribers` de Supabase, con envío por Resend y composer de campañas en `/admin`.
**Motivo:** tener el control de la lista para newsletters y alertas propias, sin depender de MailerLite (tenía 48 suscriptores).
**Detalle:** migraciones `005_newsletter_subscribers` y `008_form_antispam` (honeypot + rate limit en la DB). Resend se paga aparte y se comparte con otro proyecto.
**Estado:** Vigente

## 2026-07-13 — Secciones nuevas: relacionados simétricos y nav por masa crítica
**Decisión:** las entradas de los catálogos se conectan con `relacionados` simétricos. Una sección nueva no entra al nav hasta tener unas 6 a 8 entradas.
**Motivo:** no ocupar el nav con secciones de 1 o 2 entradas. Hasta entonces se llega a ellas por relacionados y por el buscador.
**Detalle:** nació con `/termas`. `.claude/rules/relacionados.md`.
**Estado:** Vigente

## 2026-07-16 — AdSense: Auto ads + ads.txt
**Decisión:** se activan Auto ads y se publica `public/ads.txt`.
**Motivo:** desde la migración, el script de AdSense cargaba pero no había ni una unidad de anuncio, y faltaba `ads.txt`.
**Detalle:** el 2026-09-22 se encontró que en el panel los anuncios automáticos estaban apagados y que un experimento de "Optimización automática" de Google bloqueaba la edición. Si caen las impresiones, revisar primero Optimización → Experimentos en el panel.
**Estado:** Reemplazada por 2026-10-29 — AdSense: unidades manuales + Auto ads solo anchor/vignette (`ads.txt` sigue vigente)

## 2026-07 — Escalar contenido por keywords, preguntando antes de abrir sección
**Decisión:** el contenido nuevo sale de keywords con volumen alto y competencia baja, en las secciones existentes. Una sección nueva se le pregunta antes a la usuaria. No se revisa cada página: se marcan los datos que no se pudieron verificar en fuente primaria.
**Motivo:** el crecimiento se apuesta a SEO orgánico. La usuaria delega la ejecución y también las decisiones de arquitectura de información.
**Detalle:** el foco temático cambió el 2026-10-01 (destinos).
**Estado:** Vigente

## 2026-07-09 — Redirects de URLs viejas en `proxy.ts`, nunca en el page
**Decisión:** toda normalización de URLs viejas se hace en `src/proxy.ts`. Para 2 o más segmentos, se busca el artículo por el último segmento y se hace un 301 a su URL canónica.
**Motivo:** `redirect()` en un Server Component devolvía 200 + meta-refresh. Los artículos se servían en URLs equivocadas (contenido duplicado) y los links viejos de WordPress daban 404.
**Detalle:** trampa en `CLAUDE.md`.
**Estado:** Vigente

## 2026-06-16 — URLs `/{categoria}/{slug}` iguales a las de WordPress
**Decisión:** los artículos migrados conservan la URL de WordPress `/{categoria}/{slug}`. Las URLs planas y con barra final redirigen con 301.
**Motivo:** conservar el posicionamiento y los backlinks del WordPress.
**Detalle:** `src/proxy.ts` y `vercel.json`.
**Estado:** Vigente

## 2026-06-30 — Booking dado de baja; IDs externos siempre verificados
**Decisión:** (1) se saca Booking del sitio. (2) No se hardcodean IDs de APIs externas sin verificarlos contra la API.
**Motivo:** (1) el alta en Booking Partner Hub fallaba siempre, y el `aid=2311236` que había en el código nunca se confirmó como cuenta propia. (2) Los taxonId y gbifKey inventados en fauna apuntaban a especies equivocadas (Madagascar, Filipinas, una tortuga en vez del guanaco) y hicieron falta dos fixes.
**Detalle:** si se quiere monetizar alojamiento, evaluar un agregador (por ejemplo TravelPayouts) en vez de Booking directo. Fauna y flora resuelven la taxonomía GBIF por `scientificName`.
**Estado:** Vigente

## 2026-06-02 — Migración de WordPress a Next.js + Supabase + Vercel
**Decisión:** se deja el WordPress (Impreza + WPML + Yoast) y se reconstruye el sitio en Next.js, con los artículos migrados a Supabase.
**Motivo:** el WordPress era lento y no soportaba un producto de plataforma: datos en vivo, mapa y planificador de viaje.
**Detalle:** el WordPress está offline desde el 2026-06-11 (DNS por Cloudflare, apuntando a Vercel). Login con Google por PKCE manual, para controlar el redirect URI y no mostrarle al usuario la URL de Supabase. Mapas con `react-leaflet` + OSM (`maplibre-gl` descartado: pantalla gris). El script de migración está en `scripts/migrate_wp_articles.py`. `proxy.ts` reemplaza a `middleware.ts` porque está deprecado en Next.js 16.
**Estado:** Vigente

-- CTR bajo (2026-12-21). Correr a mano en el SQL Editor de Supabase. Idempotente.
UPDATE articles AS a SET seo_title = v.t, seo_description = v.d
FROM (VALUES
  ('paxillus-involutus', 'es', 'Paxillus involutus: Hongo Tóxico que Parece Comestible', 'El Paxillus involutus (paxilo enrollado) puede destruir glóbulos rojos y dañar los riñones. Cómo es, dónde se registró en Patagonia y con qué se confunde.')
) AS v(slug, lang, t, d)
WHERE a.slug = v.slug AND a.language = v.lang
RETURNING a.language, a.slug, a.seo_title;

insert into sql_log (file, note) values ('2026-12-21-ctr', 'título y descripción de paxillus-involutus con CTR bajo')
on conflict (file) do update set applied_at = now();

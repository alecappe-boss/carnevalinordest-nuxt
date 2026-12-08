export default defineEventHandler(() => ({
  sfilate: one<any>('SELECT COUNT(*) n FROM sfilate')!.n,
  gruppi: one<any>('SELECT COUNT(*) n FROM gruppi')!.n,
  comuni: one<any>('SELECT COUNT(DISTINCT comune) n FROM sfilate')!.n,
  media: one<any>('SELECT COUNT(*) n FROM media')!.n,
  province: all(`SELECT p.slug, p.nome, p.regione, p.principale, COUNT(DISTINCT c.slug) AS comuni, COUNT(s.id) AS sfilate
                   FROM province p LEFT JOIN comuni c ON c.provincia = p.slug LEFT JOIN sfilate s ON s.comune = c.slug
                  GROUP BY p.slug ORDER BY p.principale DESC, sfilate DESC`),
}))

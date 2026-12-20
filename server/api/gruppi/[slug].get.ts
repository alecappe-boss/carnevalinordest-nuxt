export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  const g = one(
    `SELECT g.id, g.slug, g.nome, g.fondazione, g.storia, g.instagram, g.facebook, g.sito, g.foto, c.nome AS comune, p.nome AS provincia_nome
       FROM gruppi g LEFT JOIN comuni c ON c.slug = g.comune LEFT JOIN province p ON p.slug = c.provincia WHERE g.slug = ?`, slug)
  if (!g) throw createError({ statusCode: 404, statusMessage: 'Gruppo non trovato' })
  const media = all('SELECT id, anno, tipo, titolo, url, tonalita, sfilata FROM media WHERE gruppo = ? ORDER BY anno DESC, id', g.id)
  const sfilate = all(
    `SELECT s.id, s.anno, s.data, s.stato, c.nome AS comune, c.slug AS comune_slug FROM partecipazioni pa
       JOIN sfilate s ON s.id = pa.sfilata JOIN comuni c ON c.slug = s.comune
      WHERE pa.gruppo = ? ORDER BY s.data DESC`, g.id)
  const anni = [...new Set([...media.map((m) => m.anno), ...sfilate.map((s) => s.anno)])].sort((a, b) => b - a)
  return { ...g, anni: anni.map((anno) => ({ anno, sfilate: sfilate.filter((s) => s.anno === anno), media: media.filter((m) => m.anno === anno) })) }
})

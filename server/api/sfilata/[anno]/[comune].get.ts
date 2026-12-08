// Scheda di una sfilata: dati, gruppi che partecipano, foto e video di quella giornata.
export default defineEventHandler((event) => {
  const anno = Number(getRouterParam(event, 'anno'))
  const comune = getRouterParam(event, 'comune')
  const s = one(
    `SELECT s.id, s.anno, s.data, s.orario, s.titolo, s.stato, s.nuova_data, s.note,
            s.locandina, s.percorso, s.mappa, s.demo,
            c.nome AS comune, c.slug AS comune_slug, p.slug AS provincia, p.nome AS provincia_nome
       FROM sfilate s JOIN comuni c ON c.slug = s.comune JOIN province p ON p.slug = c.provincia
      WHERE s.anno = ? AND s.comune = ?`, anno, comune)
  if (!s) throw createError({ statusCode: 404, statusMessage: 'Sfilata non trovata' })
  const gruppi = all('SELECT g.slug, g.nome FROM partecipazioni pa JOIN gruppi g ON g.id = pa.gruppo WHERE pa.sfilata = ? ORDER BY g.nome', s.id)
  const media = all('SELECT m.id, m.tipo, m.titolo, m.url, m.tonalita FROM media m WHERE m.sfilata = ? ORDER BY m.id', s.id)
  const video = all('SELECT id, titolo, visualizzazioni FROM youtube WHERE sfilata = ? ORDER BY data', s.id)
  return { ...s, gruppi, media, video }
})

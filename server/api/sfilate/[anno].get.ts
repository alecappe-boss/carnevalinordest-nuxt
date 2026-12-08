export default defineEventHandler((event) => {
  const anno = Number(getRouterParam(event, 'anno'))
  const rows = all(
    `SELECT s.id, s.data, s.orario, s.titolo, s.stato, s.nuova_data, s.note,
            (SELECT y.id FROM youtube y WHERE y.sfilata = s.id LIMIT 1) AS video,
            c.nome AS comune, c.slug AS comune_slug, p.slug AS provincia, p.nome AS provincia_nome
       FROM sfilate s JOIN comuni c ON c.slug = s.comune JOIN province p ON p.slug = c.provincia
      WHERE s.anno = ? ORDER BY s.data, c.nome`, anno)
  const gr = all('SELECT pa.sfilata, g.slug, g.nome FROM partecipazioni pa JOIN gruppi g ON g.id = pa.gruppo ORDER BY g.nome')
  return rows.map((r) => ({ ...r, gruppi: gr.filter((g) => g.sfilata === r.id).map(({ slug, nome }) => ({ slug, nome })) }))
})

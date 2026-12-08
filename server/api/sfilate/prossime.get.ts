// Prossime sfilate (annullate escluse; una rinviata vale alla nuova data).
// Ordine: data, ora, poi a parità di ora le province in evidenza (Venezia, Treviso, Padova), poi il paese.
// La prima della lista porta anche `altre`: le sfilate che partono alla sua stessa data e ora, nello stesso ordine.
export default defineEventHandler(() => {
  const anno = one<{ anno: number }>('SELECT MAX(anno) AS anno FROM sfilate')?.anno
  const righe = all(
    `SELECT s.id, COALESCE(s.nuova_data, s.data) AS giorno, s.data, s.orario, s.titolo, s.stato, s.nuova_data,
            c.nome AS comune, c.slug AS comune_slug, p.nome AS provincia_nome, p.slug AS provincia
       FROM sfilate s JOIN comuni c ON c.slug = s.comune JOIN province p ON p.slug = c.provincia
      WHERE s.anno = ? AND s.stato <> 'annullata'
      ORDER BY giorno, s.orario, p.principale DESC,
               CASE p.slug WHEN 'venezia' THEN 1 WHEN 'treviso' THEN 2 WHEN 'padova' THEN 3 ELSE 9 END, c.nome`, anno)
  return righe.slice(0, 6).map((r, i) => {
    const { giorno, ...resto } = r
    if (i > 0) return resto
    return { ...resto, altre: righe.slice(1).filter((x) => x.giorno === giorno && x.orario === r.orario).map((x) => ({ id: x.id, comune: x.comune, comune_slug: x.comune_slug, provincia: x.provincia, provincia_nome: x.provincia_nome })) }
  })
})

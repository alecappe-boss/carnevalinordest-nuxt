// Ordine voluto: Venezia, Treviso, Padova, poi le altre in ordine alfabetico
export default defineEventHandler(() => all(`SELECT * FROM province ORDER BY principale DESC,
  CASE slug WHEN 'venezia' THEN 1 WHEN 'treviso' THEN 2 WHEN 'padova' THEN 3 ELSE 9 END, nome`))

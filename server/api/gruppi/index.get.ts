export default defineEventHandler(() =>
  all(`SELECT g.slug, g.nome, g.fondazione, g.instagram, g.facebook, g.sito, g.foto, c.nome AS comune, p.slug AS provincia, p.nome AS provincia_nome,
              (SELECT COUNT(*) FROM media m WHERE m.gruppo = g.id) AS n_media
         FROM gruppi g LEFT JOIN comuni c ON c.slug = g.comune LEFT JOIN province p ON p.slug = c.provincia
        ORDER BY g.nome`))

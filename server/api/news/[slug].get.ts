export default defineEventHandler((event) => {
  const n = one('SELECT slug, titolo, data, categoria, estratto, corpo FROM news WHERE slug = ?', getRouterParam(event, 'slug'))
  if (!n) throw createError({ statusCode: 404, statusMessage: 'Notizia non trovata' })
  return n
})

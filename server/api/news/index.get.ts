export default defineEventHandler(() => all('SELECT slug, titolo, data, categoria, estratto FROM news ORDER BY data DESC'))

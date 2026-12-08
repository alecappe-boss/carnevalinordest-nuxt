// Video reali del canale YouTube, dal più recente. `url` è la miniatura grande di YouTube (se manca, la pagina ripiega su quella normale).
export default defineEventHandler(() =>
  all(`SELECT id, anno, titolo, comune, sigla, data, visualizzazioni, copertina FROM youtube ORDER BY data DESC`)
    .map((v) => ({ ...v, tipo: 'video', url: `https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`, tonalita: 0 })))

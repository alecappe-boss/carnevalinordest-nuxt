// Crea db/carnevali.sqlite con lo schema e i DATI FITTIZI (demo = 1).
// Uso:  npm run db:seed        (ricrea il file da zero)
// I comuni e le province sono reali; gruppi, sfilate, notizie, foto e video sono inventati.
import { DatabaseSync } from 'node:sqlite'
import { readFileSync, rmSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const file = join(dir, 'carnevali.sqlite')
// Se il file è aperto da un altro processo (es. il server di prova su Windows) non si può cancellare:
// in quel caso si svuotano e si ricreano le tabelle nello stesso file.
let aperto = false
if (existsSync(file)) { try { rmSync(file) } catch { aperto = true } }
const db = new DatabaseSync(file)
// una sola transazione: chi legge (server di prova) vede o i dati vecchi o quelli nuovi, mai un file a metà
db.exec('PRAGMA foreign_keys = OFF; PRAGMA busy_timeout = 15000; BEGIN IMMEDIATE')
if (aperto) {
  for (const { name } of db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all()) db.exec(`DROP TABLE "${name}"`)
}
db.exec(readFileSync(join(dir, 'schema.sql'), 'utf8'))

// generatore pseudo-casuale deterministico: ogni run produce gli stessi dati
let seed = 20261208
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296)
const pick = (a) => a[Math.floor(rnd() * a.length)]
const slugify = (s) => s.toLowerCase().replace(/æ/g, 'ae').replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const province = [
  ['venezia', 'Venezia', 'Veneto', 1], ['treviso', 'Treviso', 'Veneto', 1], ['padova', 'Padova', 'Veneto', 1],
  ['rovigo', 'Rovigo', 'Veneto', 0], ['vicenza', 'Vicenza', 'Veneto', 0],
  ['pordenone', 'Pordenone', 'Friuli-Venezia Giulia', 0],
  ['udine', 'Udine', 'Friuli-Venezia Giulia', 0],
]
const comuni = [
  ['Jesolo', 'venezia'], ['Caorle', 'venezia'], ['San Donà di Piave', 'venezia'], ['Musile di Piave', 'venezia'],
  ['Marcon', 'venezia'], ['Spinea', 'venezia'], ['Zelarino', 'venezia'], ['Eraclea', 'venezia'],
  ['Paese', 'treviso'], ['Vazzola', 'treviso'], ['Motta di Livenza', 'treviso'], ['Castagnole', 'treviso'],
  ['Zero Branco', 'treviso'], ['Santa Lucia di Piave', 'treviso'],
  ['Piove di Sacco', 'padova'], ['Abano Terme', 'padova'], ['Cittadella', 'padova'], ['Este', 'padova'],
  ['Rosolina Mare', 'rovigo'], ['Pojana Maggiore', 'vicenza'], ['Lignano Sabbiadoro', 'udine'], ['Prata di Pordenone', 'pordenone'],
]
const gruppiBase = [
  ['I Mattacchioni', 'Jesolo'], ['Amici del Carro', 'Musile di Piave'], ['Gruppo Coriandoli', 'Paese'],
  ['Carristi del Piave', 'San Donà di Piave'], ['Le Maschere Blu', 'Caorle'], ['I Sempre in Festa', 'Vazzola'],
  ['Gruppo Fantasia', 'Marcon'], ['Allegra Brigata', 'Spinea'], ['I Giovani Carristi', 'Motta di Livenza'],
  ['Gruppo Stella Filante', 'Castagnole'], ['Quei della Piazza', 'Zero Branco'], ['Compagnia del Sorriso', 'Piove di Sacco'],
  ['Gli Scalmanati', 'Cittadella'], ['Amici di Via Roma', 'Eraclea'], ['Gruppo Girandola', 'Santa Lucia di Piave'],
  ['I Folli del Mare', 'Rosolina Mare'], ['Carro Arlecchino', 'Pojana Maggiore'], ['Gruppo Aquilone', 'Prata di Pordenone'],
]
const storie = [
  'Nato da un gruppo di amici che costruivano il primo carro in un garage, oggi conta oltre cento figuranti.',
  'Il gruppo prende il nome da una vecchia osteria del paese e sfila ogni anno con un tema diverso.',
  'Fondato da alcune famiglie del quartiere, ha ricevuto più volte il premio per il carro più originale.',
  null,
]

const ins = (sql) => db.prepare(sql)
const iProv = ins('INSERT INTO province VALUES (?,?,?,?)')
for (const p of province) iProv.run(...p)
const iCom = ins('INSERT INTO comuni VALUES (?,?,?)')
for (const [n, p] of comuni) iCom.run(slugify(n), n, p)

const iGr = ins('INSERT INTO gruppi (slug,nome,comune,fondazione,storia,demo) VALUES (?,?,?,?,?,1)')
const gruppi = gruppiBase.map(([nome, comune], i) => {
  const r = iGr.run(slugify(nome), nome, slugify(comune), 1975 + Math.floor(rnd() * 45), storie[i % storie.length])
  return { id: Number(r.lastInsertRowid), nome, comune: slugify(comune) }
})

// domeniche dal 10 gennaio al 1 marzo di un anno
const domeniche = (anno) => {
  const out = []
  for (let d = new Date(Date.UTC(anno, 0, 10)); d <= new Date(Date.UTC(anno, 2, 1)); d.setUTCDate(d.getUTCDate() + 1))
    if (d.getUTCDay() === 0) out.push(d.toISOString().slice(0, 10))
  return out
}

const iSf = ins('INSERT INTO sfilate (anno,data,orario,comune,titolo,stato,nuova_data,note,percorso,demo) VALUES (?,?,?,?,?,?,?,?,?,1)')
const iPart = ins('INSERT OR IGNORE INTO partecipazioni VALUES (?,?)')
const iMed = ins('INSERT INTO media (gruppo,sfilata,anno,tipo,titolo,url,tonalita,demo) VALUES (?,?,?,?,?,NULL,?,1)')
const sfilate = []
for (const anno of [2025, 2026, 2027]) {
  const dom = domeniche(anno)
  for (const [i, [nome]] of comuni.entries()) {
    const slug = slugify(nome)
    // scheda di esempio solo per metà dei paesi (senza rnd, per non cambiare gli altri dati): gli altri mostrano «in arrivo»
    const scheda = i % 2 === 0 ? [`Partenza da via Roma, giro del centro e arrivo in piazza a ${nome}.`] : [null]
    const data = pick(dom)
    let stato = anno < 2027 ? 'svolta' : 'in programma'
    let nuova = null, note = null
    if (anno === 2027) {
      const x = rnd()
      if (x < 0.35) stato = 'confermata'
      else if (x < 0.45) { stato = 'rinviata'; nuova = pick(dom); note = 'Rinviata per maltempo.' }
    }
    const ora = pick(['14:00', '14:30', '15:00'])
    // 2025 e 2026 sono il calendario reale (ricavato dai video, più sotto): qui il calendario di prova è solo il 2027,
    // ma i numeri casuali si estraggono comunque, così i dati di prova restano identici
    const id = anno === 2027 ? Number(iSf.run(anno, data, ora, slug, `Carnevale di ${nome} ${anno}`, stato, nuova, note, ...scheda).lastInsertRowid) : null
    sfilate.push({ id, anno, comune: slug, nome })
    const locali = gruppi.filter((g) => g.comune === slug)
    const altri = gruppi.filter((g) => g.comune !== slug).sort(() => rnd() - 0.5).slice(0, 2 + Math.floor(rnd() * 3))
    for (const g of [...locali, ...altri]) {
      if (id) iPart.run(id, g.id)
      if (stato === 'svolta') {
        const nf = 2 + Math.floor(rnd() * 5)
        for (let k = 1; k <= nf; k++) iMed.run(g.id, id, anno, 'foto', `${g.nome} a ${nome} ${anno} — foto ${k}`, Math.floor(rnd() * 360))
        if (rnd() < 0.6) iMed.run(g.id, id, anno, 'video', `${g.nome} a ${nome} ${anno} — video`, Math.floor(rnd() * 360))
      }
    }
  }
}

// ── GRUPPI REALI (db/gruppi.json): follower e seguiti di @carnevali_nordest che sono gruppi/comitati/associazioni ──
// I gruppi di prova qui sopra servivano solo a mantenere identici i numeri casuali: si tolgono, con le loro foto di prova.
db.exec('DELETE FROM media WHERE demo = 1; DELETE FROM partecipazioni; DELETE FROM gruppi WHERE demo = 1;')
if (existsSync(join(dir, 'gruppi.json'))) {
  const iGrR = db.prepare('INSERT INTO gruppi (slug,nome,comune,instagram,foto,demo) VALUES (?,?,?,?,?,0)')
  const iComG = db.prepare('INSERT OR IGNORE INTO comuni VALUES (?,?,?)')
  for (const g of JSON.parse(readFileSync(join(dir, 'gruppi.json'), 'utf8')).gruppi) {
    if (g.comune) iComG.run(slugify(g.comune), g.comune, g.provincia)
    iGrR.run(slugify(g.nome), g.nome, g.comune ? slugify(g.comune) : null, g.instagram ?? null, g.instagram && existsSync(join(dir, '..', 'public', 'gruppi', g.instagram + '.jpg')) ? '/gruppi/' + g.instagram + '.jpg' : null)
  }
}

const sf = (anno, nome) => sfilate.find((s) => s.anno === anno && s.nome === nome)
const iNews = ins('INSERT INTO news (slug,titolo,data,categoria,estratto,corpo,sfilata,demo) VALUES (?,?,?,?,?,?,?,1)')
const news = [
  ['Il calendario 2027 è online', '2026-12-05', 'novita', 'Sono già inserite le prime sfilate della prossima stagione: Veneto e Friuli, con Venezia, Treviso e Padova in evidenza.',
    'Il calendario della stagione 2027 è online. Le sfilate indicate come "in programma" sono quelle di cui si conosce la data abituale; quando i comitati la confermano, lo stato diventa "confermata".\n\nLe date possono cambiare: tutti i rinvii saranno segnalati qui, nella pagina delle notizie.', null],
  ['Rinviato il Carnevale di Jesolo', '2026-12-06', 'rinvio', 'Per maltempo la sfilata viene spostata alla domenica successiva.',
    'Il comitato organizzatore ha comunicato lo spostamento della sfilata alla domenica successiva. Gli orari restano invariati.\n\nIl calendario è già stato aggiornato.', sf(2027, 'Jesolo')?.id ?? null],
  ['Una nota sulle foto pubblicate', '2026-11-20', 'avviso', 'Come chiedere la rimozione di una foto o di un video.',
    'Le foto sono scattate durante sfilate pubbliche. Chi desidera che una foto o un video venga rimosso può scriverlo dalla pagina Contatti: l\'immagine verrà tolta il prima possibile.', null],
  ['Nuovi gruppi nella sezione Gruppi', '2026-11-10', 'novita', 'Aggiunte le schede di altri gruppi del Veneto e del Friuli.',
    'Le schede dei gruppi si arricchiscono: storia, anno di fondazione e, sotto, la galleria di foto e video anno per anno.', null],
]
for (const [t, d, c, e, b, s] of news) iNews.run(slugify(t), t, d, c, e, b, s)

// ── CALENDARIO REALE 2025 e 2026, ricavato dai video del canale YouTube ──────────────────────────
// Ogni titolo è del tipo «Carnevale Mira (VE) - 18/04/2026»: da lì si ricavano paese, provincia e data.
// L'orario non c'è nei titoli, quindi resta vuoto; lo stato è «svolta». Il video si collega alla sua sfilata.
const SIGLE = { VE: 'venezia', TV: 'treviso', PD: 'padova', PN: 'pordenone', RO: 'rovigo', VI: 'vicenza' }
// paesi senza sigla nel titolo, e nomi scritti in modo diverso da un video all'altro
const PROVINCIA_PAESE = { 'Monfalcone': 'gorizia', 'San Donà di Piave': 'venezia', 'Zenson di Piave': 'treviso', 'Eraclea': 'venezia' }
const NOME_PAESE = (n) => n.replace('Campagnia', 'Campagna').replace(/La Salute ?\/ ?San Giorgio di Livenza/, 'La Salute / San Giorgio di Livenza')
const ANNI_CALENDARIO = [] // nessun calendario reale: i video restano solo nella pagina Video
if (existsSync(join(dir, 'youtube.json'))) {
  const yt = JSON.parse(readFileSync(join(dir, 'youtube.json'), 'utf8'))
  const iYt = db.prepare('INSERT OR IGNORE INTO youtube (id,titolo,comune,sigla,data,anno,visualizzazioni,copertina,sfilata) VALUES (?,?,?,?,?,?,?,?,?)')
  const iComR = db.prepare('INSERT OR IGNORE INTO comuni VALUES (?,?,?)')
  const iSfR = db.prepare("INSERT INTO sfilate (anno,data,orario,comune,titolo,stato,demo) VALUES (?,?,NULL,?,?,'svolta',0)")
  const trovata = new Map() // «anno|comune» → id della sfilata
  // dal più vecchio al più recente, così l'ordine degli id segue le date
  for (const v of [...yt.video].reverse()) {
    const m = v.titolo.match(/^Carn[ae]vale (?:estivo )?(.+?)(?: \(([A-Z]{2})\))? - (\d{2})\/(\d{2})\/(\d{4})(?: \(.+\))?$/)
    if (!m) { console.log('Titolo non riconosciuto, salto:', v.titolo); continue }
    const nome = NOME_PAESE(m[1]), anno = Number(m[5]), data = `${m[5]}-${m[4]}-${m[3]}`
    let idSf = null
    if (ANNI_CALENDARIO.includes(anno)) {
      const prov = m[2] ? SIGLE[m[2]] : PROVINCIA_PAESE[nome]
      if (!prov) { console.log('Provincia sconosciuta, salto la sfilata:', v.titolo); }
      else {
        iComR.run(slugify(nome), nome, prov)
        const chiave = `${anno}|${slugify(nome)}`
        if (!trovata.has(chiave)) trovata.set(chiave, Number(iSfR.run(anno, data, slugify(nome), `Carnevale di ${nome} ${anno}`).lastInsertRowid))
        else console.log('Due video per la stessa sfilata (collego al primo):', v.titolo)
        idSf = trovata.get(chiave)
      }
    }
    iYt.run(v.id, v.titolo, nome, m[2] ?? null, data, anno, v.visualizzazioni ?? null, Object.values(yt.copertine ?? {}).includes(v.id) ? 1 : 0, idSf)
  }
}

db.exec('COMMIT')
console.log('Database creato:', file)
for (const t of ['province', 'comuni', 'gruppi', 'sfilate', 'partecipazioni', 'media', 'news', 'youtube'])
  console.log(t.padEnd(15), db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n)

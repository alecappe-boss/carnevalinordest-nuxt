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
const ins = (sql) => db.prepare(sql)
const iProv = ins('INSERT INTO province VALUES (?,?,?,?)')
for (const p of province) iProv.run(...p)
const iCom = ins('INSERT OR IGNORE INTO comuni VALUES (?,?,?)')

// ── CALENDARIO 2027 REALE (db/sfilate-2027.json): locandine dei comitati e segnalazioni dei lettori ──
const sfilate = []
{
  const iSf = ins("INSERT INTO sfilate (anno,data,orario,comune,titolo,stato,note,demo) VALUES (2027,?,NULL,?,?,'in programma',?,0)")
  for (const s of JSON.parse(readFileSync(join(dir, 'sfilate-2027.json'), 'utf8')).sfilate) {
    iCom.run(slugify(s.comune), s.comune, s.provincia)
    const id = Number(iSf.run(s.data, slugify(s.comune), 'Carnevale di ' + s.comune + ' 2027', s.note ?? null).lastInsertRowid)
    sfilate.push({ id, anno: 2027, comune: slugify(s.comune), nome: s.comune })
  }
}

// ── GRUPPI REALI (db/gruppi.json): follower e seguiti di @carnevali_nordest che sono gruppi/comitati/associazioni ──
// I gruppi di prova qui sopra servivano solo a mantenere identici i numeri casuali: si tolgono, con le loro foto di prova.
db.exec('DELETE FROM media WHERE demo = 1; DELETE FROM partecipazioni; DELETE FROM gruppi WHERE demo = 1;')
if (existsSync(join(dir, 'gruppi.json'))) {
  const fotoScelte = existsSync(join(dir, 'foto-gruppi.json')) ? JSON.parse(readFileSync(join(dir, 'foto-gruppi.json'), 'utf8')) : {}
  const iGrR = db.prepare('INSERT INTO gruppi (slug,nome,comune,instagram,facebook,sito,foto,fondazione,storia,demo) VALUES (?,?,?,?,?,?,?,?,?,0)')
  const iComG = db.prepare('INSERT OR IGNORE INTO comuni VALUES (?,?,?)')
  for (const g of JSON.parse(readFileSync(join(dir, 'gruppi.json'), 'utf8')).gruppi) {
    if (g.comune) iComG.run(slugify(g.comune), g.comune, g.provincia)
    iGrR.run(slugify(g.nome), g.nome, g.comune ? slugify(g.comune) : null, g.instagram ?? null, g.facebook ?? null, g.sito ?? null, fotoScelte[g.instagram] ?? fotoScelte[slugify(g.nome)] ?? (g.sito ? fotoScelte[new URL(g.sito).hostname.replace(/^www\.|\.\w+$/g, '')] : null) ?? null, g.fondazione ?? null, g.storia ?? null) // solo le foto approvate, in db/foto-gruppi.json (chiave: handle Instagram, o slug per i gruppi senza Instagram)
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

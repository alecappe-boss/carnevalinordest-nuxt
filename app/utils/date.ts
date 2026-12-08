const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato']
const parse = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y!, m! - 1, d!)) }
export const giorno = (iso: string) => parse(iso).getUTCDate()
export const meseNome = (iso: string) => MESI[parse(iso).getUTCMonth()]!
export const giornoSett = (iso: string) => GIORNI[parse(iso).getUTCDay()]!
export const dataLunga = (iso: string) => { const d = parse(iso); return `${GIORNI[d.getUTCDay()]} ${d.getUTCDate()} ${MESI[d.getUTCMonth()]} ${d.getUTCFullYear()}` }
export const dataBreve = (iso: string) => { const d = parse(iso); return `${d.getUTCDate()} ${MESI[d.getUTCMonth()]} ${d.getUTCFullYear()}` }

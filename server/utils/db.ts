import { DatabaseSync } from 'node:sqlite'
import { join } from 'node:path'

// Il database è un file SQLite: si legge in sola lettura. Il sito pubblico è generato
// staticamente (nuxt generate), quindi il file serve solo in fase di build/anteprima.
let db: DatabaseSync | null = null
export function useDb() {
  if (!db) db = new DatabaseSync(join(process.cwd(), 'db', 'carnevali.sqlite'), { readOnly: true })
  return db
}
export const all = <T = any>(sql: string, ...p: any[]) => useDb().prepare(sql).all(...p).map((r) => ({ ...r })) as T[]
export const one = <T = any>(sql: string, ...p: any[]) => {
  const r = useDb().prepare(sql).get(...p)
  return (r ? { ...r } : null) as T | null
}

import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { FIELDS, emptyValue } from '../shared/fields.ts'

export const column = (key) => key.replaceAll('.', '_')
const quoted = (key) => `"${column(key)}"`

function columnType(f) {
  if (f.type === 'staff') return 'TEXT NOT NULL REFERENCES staff(id)'
  const sql = { number: 'REAL', bool: 'INTEGER' }[f.type] ?? 'TEXT'
  const value = emptyValue(f)
  const literal = Array.isArray(value) ? "'[]'"
    : typeof value === 'string' ? `'${value.replaceAll("'", "''")}'` : Number(value)
  return `${sql} NOT NULL DEFAULT ${literal}`
}

export function openDb(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE, password TEXT NOT NULL,
      name TEXT NOT NULL, office TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, userId INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS staff (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, color TEXT NOT NULL, enabled INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS activity (
      id INTEGER PRIMARY KEY, resource TEXT NOT NULL, recordId INTEGER NOT NULL,
      text TEXT NOT NULL, stamp TEXT NOT NULL, by TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS activity_record ON activity(resource, recordId);
  `)
  for (const [table, fields] of Object.entries(FIELDS)) {
    db.exec(`CREATE TABLE IF NOT EXISTS ${table} (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ref TEXT NOT NULL DEFAULT '',
      ${fields.map((f) => `${quoted(f.key)} ${columnType(f)}`).join(',\n')}
    )`)
    // Fields added to shared/fields.ts later appear in existing databases too.
    const have = new Set(db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name))
    for (const f of fields) {
      if (!have.has(column(f.key))) db.exec(`ALTER TABLE ${table} ADD COLUMN ${quoted(f.key)} ${columnType(f)}`)
    }
  }
  db.exec(`CREATE TABLE IF NOT EXISTS company_people (
    companyId INTEGER NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    contactId INTEGER NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
    role TEXT NOT NULL, PRIMARY KEY (companyId, contactId)
  )`)
  return db
}

export function transaction(db, fn) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = fn()
    db.exec('COMMIT')
    return result
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  }
}

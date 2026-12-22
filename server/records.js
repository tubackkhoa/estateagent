import { FIELDS, emptyValue } from '../shared/fields.ts'
import { column } from './db.js'

const MAX_ROWS = 2000 // per table; the demo is open to the public

const CONFIG = {
  applicants: { ref: 'DEMA', noun: 'Applicant', title: (r) => r.name, search: ['name', 'contacts.email', 'contacts.mobile', 'contacts.home'] },
  properties: { ref: 'DEMP', noun: 'Property', title: (r) => r.line1, search: ['line1', 'address', 'vendor', 'status'] },
  contacts: { ref: 'DEMC', noun: 'Contact', title: (r) => r.name, search: ['title', 'first', 'last', 'contacts.email', 'contacts.mobile', 'contacts.home'] },
  companies: { ref: 'DEMO', noun: 'Company', title: (r) => r.name, search: ['name', 'branch', 'role', 'address.town'] },
  landlords: { search: ['name', 'email', 'phone'] },
  tenancies: { search: ['property', 'tenant', 'status'] },
  events: { search: ['title', 'type'], order: '"date", "start"' },
  apps: { search: ['name', 'publisher', 'category'], order: 'name COLLATE NOCASE' },
}

export class Invalid extends Error {
  constructor(errors) { super('Please check the highlighted fields.'); this.errors = errors }
}

export const today = () => new Date().toISOString().slice(0, 10)
const pounds = (n) => `£${n.toLocaleString('en-GB')}`
const isDate = (v) => /^\d{4}-\d\d-\d\d$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v)

function clean(f, v) {
  if (f.type === 'bool') {
    if (typeof v !== 'boolean') throw 'Must be yes or no'
    return v
  }
  if (f.type === 'number') {
    if (typeof v !== 'number' || !Number.isFinite(v)) throw 'Enter a number'
    if (v < (f.min ?? -Infinity)) throw `Must be at least ${f.min}`
    if (v > (f.max ?? Infinity)) throw `Must be at most ${f.max}`
    return v
  }
  if (f.type === 'list') {
    if (!Array.isArray(v) || v.some((x) => typeof x !== 'string')) throw 'Must be a list of text'
    const items = v.map((x) => x.trim()).filter(Boolean)
    if (items.length > 50 || items.some((x) => x.length > 200)) throw 'Too long'
    return items
  }
  if (typeof v !== 'string') throw 'Must be text'
  v = v.trim()
  if (!v) {
    if (f.required) throw 'Required'
    if (f.type !== 'select' || f.options.includes('')) return v
  }
  if (v.length > (f.max ?? 200)) throw `Keep this under ${f.max ?? 200} characters`
  if (f.type === 'select' && !f.options.includes(v)) throw 'Choose one of the options'
  if (f.type === 'date' && !isDate(v)) throw 'Enter a valid date'
  if (f.type === 'time' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) throw 'Enter a valid time'
  if (f.type === 'email' && !/^[^\s@]+@[^\s@]+$/.test(v)) throw 'Enter a valid e-mail address'
  if (f.type === 'url' && !/^https?:\/\/\S+$/i.test(v)) throw 'Must start with http:// or https://'
  return v
}

export function createStore(db) {
  const now = () => new Date().toISOString().slice(0, 16).replace('T', ' ')

  function toRecord(resource, row) {
    const record = { id: row.id, ref: row.ref }
    for (const f of FIELDS[resource]) {
      let v = row[column(f.key)]
      if (f.type === 'bool') v = !!v
      if (f.type === 'list') v = JSON.parse(v)
      const [a, b] = f.key.split('.')
      if (b) (record[a] ??= {})[b] = v
      else record[a] = v
    }
    if (resource === 'contacts') record.name = [record.title, record.first, record.last].filter(Boolean).join(' ')
    if (resource === 'properties') {
      record.priceLabel = record.askingPrice ? pounds(record.askingPrice) + (record.marketType === 'Lettings' ? ' per month' : '') : ''
    }
    return record
  }

  // body is flat: { "contacts.email": "..." }. Only known fields are read.
  function validate(resource, body, existing) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Invalid({})
    const errors = {}, values = {}
    for (const f of FIELDS[resource]) {
      let v = Object.hasOwn(body, f.key) ? body[f.key] : undefined
      if (v === undefined) {
        if (existing) continue
        v = f.key === 'registered' ? today() : emptyValue(f)
      }
      try { values[f.key] = clean(f, v) } catch (e) {
        if (typeof e !== 'string') throw e
        errors[f.key] = e
      }
    }
    const final = (key) => values[key] ?? existing?.[column(key)]
    if (resource === 'applicants' && final('requirement.rentTo') < final('requirement.rentFrom')) errors['requirement.rentTo'] ??= 'Must not be below rent from'
    if (resource === 'events') {
      if (final('end') <= final('start')) errors.end ??= 'Must be after the start'
      if (!errors.staffId && !db.prepare('SELECT 1 FROM staff WHERE id = ?').get(final('staffId'))) errors.staffId = 'Choose a staff member'
    }
    if (resource === 'tenancies' && final('endDate') && final('startDate') > final('endDate')) errors.endDate ??= 'Must be after the start date'
    if (Object.keys(errors).length) throw new Invalid(errors)
    return values
  }

  const toSql = (v) => (Array.isArray(v) ? JSON.stringify(v) : typeof v === 'boolean' ? Number(v) : v)
  const rowOf = (resource, id) => db.prepare(`SELECT * FROM ${resource} WHERE id = ?`).get(id)

  const store = {
    has: (resource) => Object.hasOwn(CONFIG, resource),

    list(resource, { q = '', from, to } = {}) {
      const { search, order = 'id DESC' } = CONFIG[resource]
      const where = [], args = []
      if (q) {
        const all = search.map((k) => `"${column(k)}"`).join(` || ' ' || `)
        where.push(`${all} LIKE ? ESCAPE '\\'`)
        args.push(`%${q.replace(/[\\%_]/g, '\\$&')}%`)
      }
      if (resource === 'events' && from && to) { where.push('"date" BETWEEN ? AND ?'); args.push(from, to) }
      return db.prepare(`SELECT * FROM ${resource} ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY ${order} LIMIT 500`)
        .all(...args).map((r) => toRecord(resource, r))
    },

    get(resource, id) {
      const row = rowOf(resource, id)
      if (!row) return null
      const record = toRecord(resource, row)
      if (!CONFIG[resource].noun) return record
      record.activity = db.prepare('SELECT id, text, stamp, by FROM activity WHERE resource = ? AND recordId = ? ORDER BY stamp DESC, id DESC LIMIT 200').all(resource, id)
      if (resource === 'companies') {
        record.people = db.prepare('SELECT contactId, role FROM company_people WHERE companyId = ?').all(id)
          .map((p) => ({ id: p.contactId, role: p.role, name: toRecord('contacts', rowOf('contacts', p.contactId)).name }))
      }
      if (resource === 'contacts') {
        record.linkedActivity = [
          ...db.prepare('SELECT c.name, p.role FROM company_people p JOIN companies c ON c.id = p.companyId WHERE p.contactId = ?').all(id)
            .map((c) => ({ type: 'company', text: `${c.role}: ${c.name}` })),
          { type: 'idchecks', text: `ID Checks (${record.identityCheck ? 1 : 0})` },
        ]
      }
      return record
    },

    log(resource, id, text, by, stamp = now()) {
      db.prepare('INSERT INTO activity (resource, recordId, text, stamp, by) VALUES (?, ?, ?, ?, ?)').run(resource, id, text, stamp, by)
    },

    create(resource, body, by) {
      const values = validate(resource, body)
      if (db.prepare(`SELECT count(*) n FROM ${resource}`).get().n >= MAX_ROWS) throw new Error('FULL')
      const keys = Object.keys(values)
      const { lastInsertRowid } = db.prepare(
        `INSERT INTO ${resource} (${keys.map((k) => `"${column(k)}"`)}) VALUES (${keys.map(() => '?')})`,
      ).run(...keys.map((k) => toSql(values[k])))
      const id = Number(lastInsertRowid)
      const { ref, noun, title } = CONFIG[resource]
      if (ref) db.prepare(`UPDATE ${resource} SET ref = ? WHERE id = ?`).run(ref + String(id).padStart(5, '0'), id)
      if (noun && by) store.log(resource, id, `${noun} registered: ${title(toRecord(resource, rowOf(resource, id)))}`, by)
      return store.get(resource, id)
    },

    update(resource, id, body, by) {
      const row = rowOf(resource, id)
      if (!row) return null
      const values = validate(resource, body, row)
      const changed = FIELDS[resource].filter((f) => f.key in values && toSql(values[f.key]) !== row[column(f.key)])
      if (changed.length) {
        db.prepare(`UPDATE ${resource} SET ${changed.map((f) => `"${column(f.key)}" = ?`)} WHERE id = ?`)
          .run(...changed.map((f) => toSql(values[f.key])), id)
        if (CONFIG[resource].noun) {
          const other = changed.filter((f) => f.key !== 'askingPrice')
          if (other.length < changed.length) store.log(resource, id, `Price changed from ${pounds(row.askingPrice)} to ${pounds(values.askingPrice)}`, by)
          if (other.length) store.log(resource, id, `Updated: ${other.map((f) => f.label).join(', ')}`, by)
        }
      }
      return store.get(resource, id)
    },

    remove(resource, id) {
      db.prepare('DELETE FROM activity WHERE resource = ? AND recordId = ?').run(resource, id)
      return db.prepare(`DELETE FROM ${resource} WHERE id = ?`).run(id).changes > 0
    },

    addNote(resource, id, text, by) {
      if (!CONFIG[resource].noun || !rowOf(resource, id)) return false
      if (typeof text !== 'string' || !text.trim() || text.length > 1000) throw new Invalid({ text: 'Enter a note of up to 1,000 characters' })
      if (db.prepare('SELECT count(*) n FROM activity WHERE resource = ? AND recordId = ?').get(resource, id).n >= 200) throw new Error('FULL')
      store.log(resource, id, text.trim(), by)
      return true
    },
    removeNote: (resource, id, noteId) =>
      db.prepare('DELETE FROM activity WHERE id = ? AND resource = ? AND recordId = ?').run(noteId, resource, id).changes > 0,

    linkPerson(companyId, contactId, role) {
      if (!rowOf('companies', companyId)) return false
      const errors = {}
      if (!Number.isInteger(contactId) || !rowOf('contacts', contactId)) errors.contactId = 'Choose a contact'
      if (typeof role !== 'string' || !role.trim() || role.length > 100) errors.role = 'Enter their role'
      if (Object.keys(errors).length) throw new Invalid(errors)
      db.prepare('INSERT INTO company_people VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET role = excluded.role').run(companyId, contactId, role.trim())
      return true
    },
    unlinkPerson: (companyId, contactId) =>
      db.prepare('DELETE FROM company_people WHERE companyId = ? AND contactId = ?').run(companyId, contactId).changes > 0,
  }
  return store
}

import { FIELDS, getPath } from '../shared/fields.ts'
import { transaction } from './db.js'
import { hashPassword } from './auth.js'
import { createStore, today } from './records.js'
import * as demo from './seed/demo.js'
import reapit from './seed/reapit.json' with { type: 'json' }

const iso = (v) => (typeof v === 'string' ? v.replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, '$3-$2-$1') : v)

// Fills an empty database; does nothing once a user exists.
export function seed(db) {
  if (db.prepare('SELECT 1 FROM users').get()) return false
  const store = createStore(db)

  const add = (resource, record) => {
    const body = {}
    for (const { key } of FIELDS[resource]) {
      const v = getPath(record, key)
      if (v !== undefined) body[key] = iso(v)
    }
    const { id } = store.create(resource, body)
    for (const a of [...(record.activity ?? [])].reverse()) {
      const when = a.date && a.time ? `${a.date} ${a.time} - ` : ''
      store.log(resource, id, when + a.text.replace(`${a.by} - `, ''), a.by, iso(a.stamp))
    }
    return id
  }
  // Lists show the newest first, so insert in reverse to keep the written order.
  const addAll = (resource, records) => new Map([...records].reverse().map((r) => [r.id, add(resource, r)]))

  transaction(db, () => {
    db.prepare('INSERT INTO users (username, password, name, office) VALUES (?, ?, ?, ?)')
      .run('demo', hashPassword('demo'), 'Demo User', 'Demo Estates')
    for (const s of demo.staff) db.prepare('INSERT INTO staff VALUES (?, ?, ?, 1)').run(s.id, s.name, s.color)

    addAll('applicants', demo.applicants)
    addAll('properties', demo.properties)
    addAll('landlords', demo.landlords)
    addAll('tenancies', demo.tenancies)
    const contacts = addAll('contacts', demo.contacts)

    const uk = { telephone: '0345 330 2965', email: 'sales@reapit.com' }
    addAll('companies', reapit.offices.map(({ city, lines }) => {
      const street = lines.slice(0, -1)
      const inUk = lines.at(-1) === 'United Kingdom'
      const postcode = street.join(' ').match(/\b[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}\b/)?.[0] ?? ''
      const middle = street.slice(1).map((l) => (inUk ? l.replace(postcode, '').replace(city, '').trim() : l)).filter(Boolean)
      return {
        name: 'Reapit', branch: city, role: 'Software provider', registered: reapit.fetched,
        contacts: { ...(inUk ? uk : {}), website: 'www.reapit.com' },
        address: { line1: street[0], line2: middle.join(', '), town: city, postcode, country: lines.at(-1) },
      }
    }))
    const companies = addAll('companies', demo.companies)
    for (const c of demo.companies) for (const p of c.people) store.linkPerson(companies.get(c.id), contacts.get(p.id), p.role)

    const monday = new Date()
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
    addAll('events', demo.events.map((e) => {
      const d = new Date(monday)
      d.setDate(d.getDate() + e.day)
      return { ...e, date: d.toISOString().slice(0, 10) }
    }))

    addAll('apps', reapit.apps)
    addAll('apps', reapit.modules.map((m) => ({ ...m, installed: true, installedOn: today() })))
  })
  return true
}

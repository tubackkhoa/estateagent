import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { openDb } from '../server/db.js'
import { seed } from '../server/seed.js'
import { createApp } from '../server/app.js'

let server, base, cookie = '', db
const call = async (method, path, body, auth = true) => {
  const r = await fetch(base + path, {
    method, headers: { 'Content-Type': 'application/json', ...(auth ? { cookie } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const raw = await r.text()
  return { status: r.status, body: raw ? JSON.parse(raw) : null, headers: r.headers }
}

before(async () => {
  db = openDb(':memory:')
  seed(db)
  server = createApp(db).listen(0, '127.0.0.1')
  await new Promise((r) => server.once('listening', r))
  base = `http://127.0.0.1:${server.address().port}/api`
  const r = await call('POST', '/login', { username: 'demo', password: 'demo' })
  assert.equal(r.status, 200)
  assert.match(r.headers.get('set-cookie'), /HttpOnly/)
  cookie = r.headers.get('set-cookie').split(';')[0]
})
after(() => server.close())

test('everything needs a login', async () => {
  for (const [m, p] of [['GET', '/session'], ['GET', '/contacts'], ['GET', '/organiser'], ['DELETE', '/contacts/1'], ['POST', '/apps']]) {
    assert.equal((await call(m, p, undefined, false)).status, 401, `${m} ${p}`)
  }
  assert.equal((await call('POST', '/login', { username: 'demo', password: 'no' }, false)).status, 401)
  assert.equal((await call('POST', '/login', { username: 'nobody', password: '' }, false)).status, 401)
  assert.equal((await call('POST', '/login', { username: {}, password: [] }, false)).status, 401)
})

test('logout ends the session', async () => {
  const r = await call('POST', '/login', { username: 'demo', password: 'demo' }, false)
  const other = r.headers.get('set-cookie').split(';')[0]
  const as = (path, method = 'GET') => fetch(base + path, { method, headers: { cookie: other } })
  assert.equal((await as('/session')).status, 200)
  assert.equal((await as('/logout', 'POST')).status, 204)
  assert.equal((await as('/session')).status, 401)
})

test('seed has the demo and reapit.com data, and runs once', async () => {
  assert.equal(seed(db), false)
  const apps = (await call('GET', '/apps')).body.items
  assert.ok(apps.length >= 60)
  assert.ok(apps.some((a) => a.publisher === 'Reapit' && a.installed))
  const offices = (await call('GET', '/companies?q=Reapit')).body.items
  assert.ok(offices.some((c) => c.address.town === 'London' && c.address.postcode === 'EC1N 8QX'))
  assert.match((await call('GET', '/properties')).body.items[0].registered, /^\d{4}-\d\d-\d\d$/)
})

const SAMPLES = {
  applicants: [{ name: 'New Person', 'contacts.email': 'n@example.com' }, { 'requirement.rentTo': 900 }, (r) => r.requirement.rentTo === 900],
  properties: [{ line1: 'Flat', address: 'Flat, London', askingPrice: 100000 }, { askingPrice: 90000 }, (r) => r.priceLabel === '£90,000'],
  contacts: [{ first: 'A', last: 'B' }, { title: 'Dr' }, (r) => r.name === 'Dr A B'],
  companies: [{ name: 'Co' }, { 'address.town': 'Leeds' }, (r) => r.address.town === 'Leeds'],
  landlords: [{ name: 'L' }, { phone: '1' }, (r) => r.phone === '1'],
  tenancies: [{ property: 'P', tenant: 'T' }, { status: 'Finished' }, (r) => r.status === 'Finished'],
  events: [{ title: 'E', staffId: 'user', date: '2030-01-02', start: '09:00', end: '10:00' }, { end: '11:00' }, (r) => r.end === '11:00'],
  apps: [{ name: 'App' }, { installed: true }, (r) => r.installed === true],
}
for (const [resource, [fields, change, check]] of Object.entries(SAMPLES)) {
  test(`create, read, update and delete ${resource}`, async () => {
    const made = await call('POST', `/${resource}`, fields)
    assert.equal(made.status, 201, JSON.stringify(made.body))
    const path = `/${resource}/${made.body.id}`
    const updated = await call('PUT', path, change)
    assert.equal(updated.status, 200, JSON.stringify(updated.body))
    const read = await call('GET', path)
    assert.ok(check(read.body), JSON.stringify(read.body))
    assert.equal((await call('POST', `/${resource}`, {})).status, 400)
    assert.equal((await call('DELETE', path)).status, 204)
    assert.equal((await call('GET', path)).status, 404)
    assert.equal((await call('DELETE', path)).status, 404)
    assert.equal((await call('PUT', path, change)).status, 404)
  })
}

test('bad values are rejected field by field', async () => {
  const bad = async (resource, body, field) => {
    const r = await call('POST', `/${resource}`, body)
    assert.equal(r.status, 400)
    assert.ok(r.body.errors[field], `${field}: ${JSON.stringify(r.body)}`)
  }
  await bad('contacts', { first: 'A', last: 'B', 'contacts.email': 'nope' }, 'contacts.email')
  await bad('contacts', { first: 'A'.repeat(300), last: 'B' }, 'first')
  await bad('contacts', { first: 'A', last: 'B', registered: '2026-02-31' }, 'registered')
  await bad('apps', { name: 'x', url: 'javascript:alert(1)' }, 'url')
  await bad('properties', { line1: 'x', address: 'y', askingPrice: -1 }, 'askingPrice')
  await bad('properties', { line1: 'x', address: 'y', status: 'Nope' }, 'status')
  await bad('applicants', { name: 'x', 'requirement.rentFrom': 5, 'requirement.rentTo': 1 }, 'requirement.rentTo')
  await bad('events', { title: 'x', staffId: 'ghost', date: '2030-01-02', start: '09:00', end: '10:00' }, 'staffId')
  await bad('events', { title: 'x', staffId: 'user', date: '2030-01-02', start: '10:00', end: '09:00' }, 'end')
  assert.equal((await call('GET', '/users')).status, 404)
  assert.equal((await call('GET', '/contacts/1%20OR%201')).status, 404)
})

test('search treats input literally', async () => {
  assert.equal((await call('GET', `/contacts?q=${encodeURIComponent("' OR 1=1 --")}`)).body.items.length, 0)
  assert.equal((await call('GET', '/contacts?q=%25')).body.items.length, 0)
  assert.ok((await call('GET', '/contacts?q=clara%20sam')).body.items.length > 0)
})

test('notes, price history and company people', async () => {
  const [p] = (await call('GET', '/properties')).body.items
  await call('PUT', `/properties/${p.id}`, { askingPrice: p.askingPrice + 5 })
  assert.equal((await call('POST', `/properties/${p.id}/activity`, { text: 'Rang vendor' })).status, 204)
  let { activity } = (await call('GET', `/properties/${p.id}`)).body
  assert.equal(activity[0].text, 'Rang vendor')
  assert.match(activity[1].text, /^Price changed from £.* to £/)
  assert.equal((await call('DELETE', `/properties/${p.id}/activity/${activity[0].id}`)).status, 204)

  const c = (await call('POST', '/contacts', { first: 'Link', last: 'Me' })).body
  const [co] = (await call('GET', '/companies')).body.items
  assert.equal((await call('POST', `/companies/${co.id}/people`, { contactId: c.id, role: 'Director' })).status, 204)
  assert.ok((await call('GET', `/companies/${co.id}`)).body.people.some((x) => x.name === 'Link Me'))
  await call('DELETE', `/contacts/${c.id}`)
  assert.ok(!(await call('GET', `/companies/${co.id}`)).body.people.some((x) => x.id === c.id))
})

test('organiser counts are live', async () => {
  const hot = async () => (await call('GET', '/organiser')).body.groups.flatMap((g) => g.rows).find((r) => r.label === 'Hot Applicants').count
  const before = await hot()
  await call('POST', '/applicants', { name: 'Hot one', status: 'Hot' })
  assert.equal(await hot(), before + 1)
})

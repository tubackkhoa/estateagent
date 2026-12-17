import express from 'express'
import cors from 'cors'
import * as data from './data.js'

const app = express()
app.use(cors())
app.use(express.json())

const week = (() => {
  // Build the current week (Thu-anchored like the captured screen) as labels.
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const ordinal = (n) => {
    const s = ['th', 'st', 'nd', 'rd']
    const v = n % 100
    return n + (s[(v - 20) % 10] || s[v] || s[0])
  }
  const start = new Date()
  start.setDate(start.getDate() - ((start.getDay() + 3) % 7)) // back to Thursday
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return { index: i, label: `${names[d.getDay()]} ${ordinal(d.getDate())}`, iso: d.toISOString().slice(0, 10) }
  })
})()

app.get('/api/session', (_req, res) => {
  res.json({ user: data.user, layout: data.organiserLayout })
})

app.get('/api/organiser', (_req, res) => {
  res.json({
    layout: data.organiserLayout,
    groups: data.organiserGroups,
    sideTabs: data.organiserSideTabs,
  })
})

app.get('/api/diary', (_req, res) => {
  res.json({
    week,
    hours: ['Early', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
    staff: data.diaryStaff,
    events: data.diaryEvents,
  })
})

app.get('/api/applicants', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  let list = data.applicantsRecent
  if (q) {
    list = list.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        (a.email || '').toLowerCase().includes(q) ||
        (a.phone || '').toLowerCase().includes(q),
    )
  }
  res.json({ applicants: list })
})

app.get('/api/applicants/:id', (req, res) => {
  const found = data.applicants.find((a) => a.id === req.params.id)
  if (!found) return res.status(404).json({ error: 'not found' })
  res.json(found)
})

app.get('/api/properties', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  let list = data.propertiesRecent
  if (q) {
    list = list.filter(
      (p) =>
        p.line1.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q) ||
        p.statusShort.toLowerCase().includes(q),
    )
  }
  res.json({ properties: list })
})

app.get('/api/properties/:id', (req, res) => {
  const found = data.properties.find((p) => p.id === req.params.id)
  if (!found) return res.status(404).json({ error: 'not found' })
  res.json(found)
})

app.get('/api/contacts', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  let list = data.contactsRecent
  if (q) {
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.email || '').toLowerCase().includes(q) ||
        (c.phone || '').toLowerCase().includes(q),
    )
  }
  res.json({ contacts: list })
})

app.get('/api/contacts/:id', (req, res) => {
  const found = data.contacts.find((c) => c.id === req.params.id)
  if (!found) return res.status(404).json({ error: 'not found' })
  res.json(found)
})

app.get('/api/companies', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  let list = data.companiesRecent
  if (q) {
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.role || '').toLowerCase().includes(q) ||
        (c.town || '').toLowerCase().includes(q),
    )
  }
  res.json({ companies: list })
})

app.get('/api/companies/:id', (req, res) => {
  const found = data.companies.find((c) => c.id === req.params.id)
  if (!found) return res.status(404).json({ error: 'not found' })
  res.json(found)
})

app.get('/api/reports', (_req, res) => {
  res.json({ menu: data.reportsMenu })
})

app.get('/api/apps', (req, res) => {
  const q = (req.query.q || '').toString().trim().toLowerCase()
  let list = data.apps
  if (req.query.installed === 'true') list = list.filter((a) => a.installed)
  if (q) {
    list = list.filter(
      (a) => a.name.toLowerCase().includes(q) || a.publisher.toLowerCase().includes(q) || a.category.toLowerCase().includes(q),
    )
  }
  const recent = data.apps.filter((a) => a.installed)
  res.json({ menu: data.appsMenu, apps: list, recent })
})

app.get('/api/lettings', (_req, res) => {
  res.json({
    menu: data.lettingsMenu,
    landlords: data.lettingsLandlords,
    tenancies: data.lettingsTenancies,
  })
})

const PORT = Number(process.env.PORT) || 4000
const HOST = process.env.HOST // unset: all interfaces
app.listen(PORT, HOST, () => console.log(`[api] Reapit mock backend on http://localhost:${PORT}`))

import express from 'express'
import { createAuth } from './auth.js'
import { transaction } from './db.js'
import { Invalid, createStore } from './records.js'
import { organiser } from './organiser.js'

export function createApp(db) {
  const app = express()
  const auth = createAuth(db)
  const store = createStore(db)
  app.disable('x-powered-by')
  app.use(express.json({ limit: '64kb' }))
  app.use('/api', (_req, res, next) => { res.set('Cache-Control', 'no-store'); next() })

  app.post('/api/login', (req, res, next) => { auth.login(req, res).catch(next) })
  app.post('/api/logout', auth.logout)
  app.use('/api', auth.required)

  app.get('/api/session', (req, res) => res.json({ user: { name: req.user.name, office: req.user.office } }))
  app.get('/api/organiser', (_req, res) => res.json({ groups: organiser(db) }))
  app.get('/api/staff', (_req, res) => {
    res.json({ items: db.prepare('SELECT * FROM staff ORDER BY name').all().map((s) => ({ ...s, enabled: !!s.enabled })) })
  })

  const notFound = (res) => res.status(404).json({ error: 'That record no longer exists.' })
  const reply = (res, result, status = 200) => (result ? res.status(status).json(result) : notFound(res))
  const done = (res, ok) => (ok ? res.status(204).end() : notFound(res))
  const text = (v) => (typeof v === 'string' ? v.trim().slice(0, 200) : '')

  app.param('resource', (_req, res, next, name) => (store.has(name) ? next() : res.status(404).json({ error: 'Not found' })))
  for (const p of ['id', 'child']) {
    app.param(p, (req, res, next, v) => {
      if (!/^\d{1,15}$/.test(v)) return notFound(res)
      req.params[p] = Number(v)
      next()
    })
  }

  app.post('/api/companies/:id/people', (req, res) => done(res, store.linkPerson(req.params.id, req.body?.contactId, req.body?.role)))
  app.delete('/api/companies/:id/people/:child', (req, res) => done(res, store.unlinkPerson(req.params.id, req.params.child)))

  app.get('/api/:resource', (req, res) => {
    res.json({ items: store.list(req.params.resource, { q: text(req.query.q), from: text(req.query.from), to: text(req.query.to) }) })
  })
  app.post('/api/:resource', (req, res) => {
    reply(res, transaction(db, () => store.create(req.params.resource, req.body, req.user.name)), 201)
  })
  app.get('/api/:resource/:id', (req, res) => reply(res, store.get(req.params.resource, req.params.id)))
  app.put('/api/:resource/:id', (req, res) => {
    reply(res, transaction(db, () => store.update(req.params.resource, req.params.id, req.body, req.user.name)))
  })
  app.delete('/api/:resource/:id', (req, res) => {
    done(res, transaction(db, () => store.remove(req.params.resource, req.params.id)))
  })
  app.post('/api/:resource/:id/activity', (req, res) => {
    done(res, store.addNote(req.params.resource, req.params.id, req.body?.text, req.user.name))
  })
  app.delete('/api/:resource/:id/activity/:child', (req, res) => {
    done(res, store.removeNote(req.params.resource, req.params.id, req.params.child))
  })

  app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }))
  app.use((err, _req, res, _next) => {
    if (err instanceof Invalid) return res.status(400).json({ error: err.message, errors: err.errors })
    if (err.message === 'FULL') return res.status(409).json({ error: 'The demo is full. Delete something first.' })
    if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: 'That request could not be read.' })
    console.error(err)
    res.status(500).json({ error: 'Something went wrong on the server.' })
  })
  return app
}

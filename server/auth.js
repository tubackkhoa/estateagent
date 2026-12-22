import { createHash, randomBytes, scrypt, scryptSync, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const DAY = 86_400_000
const COOKIE = 'ea_session'
const sha = (s) => createHash('sha256').update(s).digest('hex')

export function hashPassword(password) {
  const salt = randomBytes(16)
  return `${salt.toString('hex')}:${scryptSync(password, salt, 32).toString('hex')}`
}
const DUMMY = hashPassword('')

async function matches(password, stored) {
  const [salt, hash] = stored.split(':').map((h) => Buffer.from(h, 'hex'))
  return timingSafeEqual(await promisify(scrypt)(password, salt, 32), hash)
}

export function createAuth(db) {
  const cookie = { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/' }
  const tokenOf = (req) => (req.headers.cookie ?? '').split(/;\s*/).find((c) => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1)

  return {
    async login(req, res) {
      const { username, password } = req.body ?? {}
      const ok = typeof username === 'string' && typeof password === 'string' && password.length <= 200
      const user = ok && db.prepare('SELECT * FROM users WHERE username = ?').get(username.trim().toLowerCase())
      if (!(await matches(ok ? password : '', user ? user.password : DUMMY)) || !user) {
        return res.status(401).json({ error: 'Wrong username or password.' })
      }
      const token = randomBytes(32).toString('base64url')
      db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now())
      db.prepare('INSERT INTO sessions VALUES (?, ?, ?)').run(sha(token), user.id, Date.now() + 7 * DAY)
      res.cookie(COOKIE, token, { ...cookie, maxAge: 7 * DAY })
      res.json({ user: { name: user.name, office: user.office } })
    },
    logout(req, res) {
      const token = tokenOf(req)
      if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(sha(token))
      res.clearCookie(COOKIE, cookie)
      res.status(204).end()
    },
    required(req, res, next) {
      const token = tokenOf(req)
      req.user = token && db.prepare('SELECT u.id, u.name, u.office FROM sessions s JOIN users u ON u.id = s.userId WHERE s.token = ? AND s.expires > ?').get(sha(token), Date.now())
      if (!req.user) return res.status(401).json({ error: 'Please sign in.' })
      next()
    },
  }
}

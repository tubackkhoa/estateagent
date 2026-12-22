import { openDb } from './db.js'
import { seed } from './seed.js'
import { createApp } from './app.js'

const PORT = Number(process.env.PORT) || 4000
const HOST = process.env.HOST // unset: all interfaces
const DB_PATH = process.env.DB_PATH || 'data/estateagent.db'

const db = openDb(DB_PATH)
if (seed(db)) console.log(`[api] Seeded ${DB_PATH}`)
createApp(db).listen(PORT, HOST, () => console.log(`[api] Listening on http://localhost:${PORT}`))

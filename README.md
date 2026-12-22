# Estate Agent

A demo estate agency CRM modelled on the layout of Reapit AgencyCloud. React + Vite + TypeScript on the front, Express + SQLite behind it. Not affiliated with Reapit.

## Getting started

Needs Node 24 or newer (it uses Node's built-in SQLite, so there is nothing else to install).

```bash
npm install
npm run dev
```

Open http://localhost:5173 and sign in with **demo** / **demo**. The database is created and seeded at `data/estateagent.db` on first start.

| Command | What it does |
|---|---|
| `npm run dev` | Vite with hot reload on 5173, API with auto-restart on 4000 |
| `npm test` | API tests against an in-memory database |
| `npm run build` | Type-check and build the web app into `dist/` |
| `npm run build:api` | Bundle the API into one file, `dist-server/index.cjs` |
| `npm run db:reset` | Delete the local database; stop the API first, then start it to seed again |
| `npm run seed:fetch` | Refresh `server/seed/reapit.json` from reapit.com |

## What you can edit

Applicants, properties, contacts, companies (with linked people), landlords, tenancies, diary appointments and apps can all be created, edited, searched and deleted. Edits and notes appear in each record's activity feed. The Organiser tiles are live counts. Reports is a menu only, and some toolbar buttons (Match, Journal, Print, Letters and similar) are visual only.

## Where things are

- `shared/fields.ts` defines every editable field once. Tables, validation and forms are all built from it. A field added here is also added to existing databases on the next start.
- `server/` is the API: `records.js` (CRUD), `auth.js` (sessions), `organiser.js` (counts), `seed.js`.
- `server/seed/demo.js` holds fictional people and properties. `server/seed/reapit.json` holds public product, integration and office information from https://www.reapit.com/.
- `src/RecordDialog.tsx` is the add/edit form, and `src/records.tsx` has the shared list and record logic.

## Running it in production

Serve `dist/` as static files (falling back to `index.html`) and proxy `/api` to `node dist-server/index.cjs`, over HTTPS. Settings: `HOST`, `PORT` (4000), `DB_PATH` (`data/estateagent.db`) and `NODE_ENV=production`, which marks the session cookie as HTTPS-only.

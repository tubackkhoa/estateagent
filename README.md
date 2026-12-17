# Estate Agent — Reapit AgencyCloud clone

A web clone of the Reapit **AgencyCloud** (RPS) desktop CRM, built with **Vite + React + TypeScript** and a lightweight **Express** mock backend. The UI replicates the real desktop app's layout, theming, and data screens, observed section by section from a running instance.

## Modules

All nine navigation sections are implemented, each with its own theme and mock API endpoints:

- **Organiser** — dashboard tiles with grouped task rows
- **Diary** — staff calendar / appointments
- **Applicant** — search flyout + applicant record
- **Property** — search flyout + property record (sales)
- **Lettings** — dark hub menu (landlords, tenancies, accounts)
- **Contact** — search flyout + contact record
- **Company** — search flyout + organisation record *(record layout modeled — the source account has no company records)*
- **Reports** — reports hub menu
- **Apps** — AppMarket hub + marketplace grid *(grid listings modeled; Property Hive reflects the real installed app)*

## Stack

- **Frontend** — Vite, React 18, React Router v6, TypeScript. Dev server on port **5173**.
- **Backend** — Express + CORS serving mock JSON on port **4000**; Vite proxies `/api` → `:4000`.

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` runs the Vite dev server and the mock API concurrently. Open http://127.0.0.1:5173.

## Notes

This is a UI/UX replica for learning and prototyping. The backend serves **mock data only** — it does not connect to Reapit's real services. Screens marked *modeled* above follow Reapit's patterns rather than a directly observed screen.

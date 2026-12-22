// Collects public, non-personal data from https://www.reapit.com/ and writes
// server/seed/reapit.json, which seeds the Apps marketplace and Company records.
// Run by hand (npm run seed:fetch); the app itself never contacts the site.
import { writeFile } from 'node:fs/promises'

const SITE = 'https://www.reapit.com'
const MODULES = [
  ['Sales CRM', 'sales-crm'], ['Lettings CRM', 'lettings-crm'], ['Bookings', 'bookings'],
  ['Property Management', 'property-management'], ['Client Accounts', 'client-accounts'],
  ['DataWarehouse', 'datawarehouse'],
]

const page = async (path) => {
  const r = await fetch(SITE + path, { signal: AbortSignal.timeout(30_000) })
  if (!r.ok) throw new Error(`${path} -> ${r.status}`)
  return r.text()
}
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const text = (html) => html
  .replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&(amp|lt|gt|quot|apos|nbsp);/g, (_, n) => NAMED[n])
  .replace(/[\u200b-\u200d]/g, '').replace(/[ \t]+/g, ' ').trim()

// Runs fn over items a few at a time, to stay gentle on the site.
async function pooled(items, fn, size = 4) {
  const out = []
  for (let i = 0; i < items.length; i += size) out.push(...await Promise.all(items.slice(i, i + size).map(fn)))
  return out
}

const first = await page('/platform/integrations')
const pageParam = first.match(/\?([0-9a-f]+_page)=2/)?.[1]
const pages = Number(first.match(/>1 \/ (\d+)</)?.[1] ?? 1)
const rest = await pooled(
  Array.from({ length: pages - 1 }, (_, i) => i + 2),
  (n) => page(`/platform/integrations?${pageParam}=${n}`),
)

const found = new Map()
for (const html of [first, ...rest]) {
  const cards = html.matchAll(/href="(\/integrations\/[^"]+)"[\s\S]*?cmsfilter-field="title"[^>]*>([\s\S]*?)<\/h4>\s*<p[^>]*>([\s\S]*?)<\/p>/g)
  for (const [, path, name, desc] of cards) found.set(path, { name: text(name), desc: text(desc), url: SITE + path })
}
const apps = await pooled([...found], async ([path, app]) => {
  const slug = (await page(path)).match(/integrations-categories\/([a-z-]+)/)?.[1] ?? 'tools'
  return { ...app, publisher: app.name, category: slug[0].toUpperCase() + slug.slice(1).replaceAll('-', ' ') }
})

const modules = await pooled(MODULES, async ([name, slug]) => {
  const desc = (await page(`/platform/${slug}`)).match(/<meta content="([^"]*)" name="description"/)?.[1] ?? ''
  return { name: `Reapit ${name}`, publisher: 'Reapit', category: 'Platform', desc: text(desc), url: `${SITE}/platform/${slug}` }
})

const contact = await page('/company/contact')
const offices = [...contact.slice(contact.indexOf('Our offices')).matchAll(/<h[3-6][^>]*>([^<]+)<\/h[3-6]>\s*(?:<\/?div[^>]*>)*<p[^>]*>([\s\S]*?)<\/p>/g)]
  .map(([, city, address]) => ({ city: text(city), lines: text(address).split('\n').map((l) => l.replace(/,\s*$/, '').trim()).filter(Boolean) }))

if (!apps.length || !offices.length) throw new Error('The site markup changed; nothing was written')
const out = { source: SITE, fetched: new Date().toISOString().slice(0, 10), modules, apps, offices }
await writeFile(new URL('../server/seed/reapit.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')
console.log(`${apps.length} apps, ${modules.length} modules, ${offices.length} offices`)

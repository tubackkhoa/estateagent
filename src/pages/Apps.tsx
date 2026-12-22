import { useState } from 'react'
import { api, type AppItem } from '../api'
import { fmtDate, isoDate } from '../format'
import { IcApps, IcCheckCircle, IcCloud, IcCloudDown, IcSearch } from '../icons'
import { confirmDelete, NewButton, report, useList } from '../records'
import RecordDialog from '../RecordDialog'

const COLOURS = ['#0a5c7a', '#6a4ea3', '#2f3a8f', '#00807e', '#b0481f', '#7a3f8f', '#3f6b3a', '#8a5a12']
const colourOf = (s: string) => COLOURS[[...s].reduce((n, c) => n + c.charCodeAt(0), 0) % COLOURS.length]

export default function AppsPage() {
  const [mine, setMine] = useState(false)
  const [query, setQuery] = useState('')
  const [form, setForm] = useState<{ record?: AppItem } | null>(null)
  const { items, loaded, error, reload } = useList<AppItem>('apps', query)
  const apps = mine ? items.filter((a) => a.installed) : items

  const act = (work: Promise<unknown>) => work.then(reload).catch(report)
  const toggle = (a: AppItem) => act(api.update('apps', a.id, { installed: !a.installed, installedOn: a.installed ? '' : isoDate(new Date()) }))
  const remove = (a: AppItem) => { if (confirmDelete(a.name)) act(api.remove('apps', a.id)) }

  return (
    <div className="content">
      <div className="lettings">
        <div className="let-panel app-panel">
          <div className="ap-search-head"><IcApps size={20} /><span className="ap-search-title">Apps</span></div>
          <div className="ap-search-box">
            <input aria-label="Search" placeholder="Search for an app" value={query} onChange={(e) => setQuery(e.target.value)} />
            <IcSearch size={16} />
          </div>
          <div className="let-menu">
            <button className={'let-item' + (mine ? '' : ' open')} onClick={() => setMine(false)}><span className="let-item-ico"><IcCloud size={20} /></span>Browse Apps</button>
            <button className={'let-item' + (mine ? ' open' : '')} onClick={() => setMine(true)}><span className="let-item-ico"><IcCloudDown size={20} /></span>My Apps</button>
          </div>
        </div>

        <div className="app-stage">
          <div className="app-stage-head">
            <h2>{mine ? 'My Apps' : 'Browse Apps'}</h2>
            <span className="app-count">{apps.length} app{apps.length === 1 ? '' : 's'}</span>
            <NewButton label="New app" onClick={() => setForm({})} />
          </div>
          {error && <div className="dlg-msg" role="alert">{error}</div>}
          <div className="app-grid">
            {apps.map((a) => (
              <div className="app-card" key={a.id}>
                <div className="app-card-top">
                  <div className="app-logo" style={{ width: 54, height: 54, background: colourOf(a.name), color: '#fff', fontSize: 22 }} aria-hidden>{a.name[0]}</div>
                  <div className="app-card-head">
                    <div className="app-card-name">{a.url ? <a href={a.url} target="_blank" rel="noreferrer">{a.name}</a> : a.name}</div>
                    <div className="app-card-cat">{[a.category, a.publisher].filter(Boolean).join(' · ')}</div>
                  </div>
                </div>
                <div className="app-card-desc">{a.desc}</div>
                {a.installed && <div className="app-installed"><IcCheckCircle size={15} /> Installed {fmtDate(a.installedOn)}</div>}
                <div className="app-card-foot">
                  <button className="linkbtn" aria-label={`Edit ${a.name}`} onClick={() => setForm({ record: a })}>Edit</button>
                  <button className="linkbtn link-danger" aria-label={`Delete ${a.name}`} onClick={() => remove(a)}>Delete</button>
                  <button className={a.installed ? 'btn' : 'app-install'} aria-label={`${a.installed ? 'Uninstall' : 'Install'} ${a.name}`} onClick={() => toggle(a)}>{a.installed ? 'Uninstall' : 'Install'}</button>
                </div>
              </div>
            ))}
            {loaded && !apps.length && <div className="app-empty">No apps to list.</div>}
          </div>
        </div>
      </div>
      {form && <RecordDialog resource="apps" noun="app" record={form.record} onClose={() => setForm(null)} onSaved={() => { setForm(null); reload() }} />}
    </div>
  )
}

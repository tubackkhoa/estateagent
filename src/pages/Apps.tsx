import { useEffect, useState } from 'react'
import { api, type AppItem, type AppsMenuItem, type AppLogo } from '../api'
import {
  IcApps, IcSearch, IcList, IcClose, IcChevronDown, IcCloud, IcCloudDown, IcClock,
  IcHexagon, IcGlobe, IcCheckCircle, IcLettings, IcProperty, IcClipboard,
} from '../icons'

const MENU_ICON: Record<string, (p: { size?: number }) => JSX.Element> = {
  cloud: IcCloud,
  clouddown: IcCloudDown,
  clock: IcClock,
}

function Glyph({ name }: { name: string }) {
  switch (name) {
    case 'hex': return <IcHexagon size={22} />
    case 'globe': return <IcGlobe size={22} />
    case 'check': return <IcCheckCircle size={22} />
    case 'key': return <IcLettings size={22} />
    case 'home': return <IcProperty size={22} />
    case 'clip': return <IcClipboard size={22} />
    case 'pay': return <span style={{ fontSize: 20, fontWeight: 700 }}>£</span>
    default: return <IcApps size={22} />
  }
}

function LogoTile({ logo, size = 54 }: { logo: AppLogo; size?: number }) {
  return (
    <div className="app-logo" style={{ width: size, height: size, background: logo.bg, color: logo.fg }}>
      <Glyph name={logo.glyph} />
    </div>
  )
}

export default function AppsPage() {
  const [menu, setMenu] = useState<AppsMenuItem[]>([])
  const [apps, setApps] = useState<AppItem[]>([])
  const [recent, setRecent] = useState<AppItem[]>([])
  const [view, setView] = useState<'browse' | 'my'>('browse')
  const [recentOpen, setRecentOpen] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    api.apps({ q: query, installed: view === 'my' })
      .then((r) => { setMenu(r.menu); setApps(r.apps); setRecent(r.recent) })
      .catch(() => {})
  }, [query, view])

  return (
    <div className="content">
      <div className="lettings">
        <div className="let-panel app-panel">
          <div className="ap-search-head">
            <IcApps size={20} />
            <span className="ap-search-title">Apps</span>
            <IcList size={18} />
            <IcClose size={18} />
          </div>
          <div className="ap-search-box">
            <input placeholder="Search for an app" value={query} onChange={(e) => setQuery(e.target.value)} />
            <IcSearch size={16} />
          </div>

          <div className="let-menu">
            {menu.map((m) => {
              const Icon = MENU_ICON[m.icon] ?? IcCloud
              if (m.expandable) {
                return (
                  <div key={m.id}>
                    <button className={'let-item' + (recentOpen ? ' open' : '')} onClick={() => setRecentOpen((v) => !v)}>
                      <span className="let-item-ico"><Icon size={20} /></span>
                      <span className="let-item-label">{m.label}</span>
                      <span className={'let-chev' + (recentOpen ? ' up' : '')}><IcChevronDown size={16} /></span>
                    </button>
                    {recentOpen && (
                      <div className="let-sub">
                        {recent.map((a) => (
                          <div className="app-recent" key={a.id}>
                            <LogoTile logo={a.logo} size={44} />
                            <div className="app-recent-body">
                              <div className="app-recent-name">{a.name}</div>
                              <div className="app-recent-pub">{a.publisher}</div>
                              <div className="app-recent-date">Installed on {a.installedOn}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }
              const active = (m.id === 'browse' && view === 'browse') || (m.id === 'my' && view === 'my')
              return (
                <button
                  key={m.id}
                  className={'let-item' + (active ? ' open' : '')}
                  onClick={() => setView(m.id === 'my' ? 'my' : 'browse')}
                >
                  <span className="let-item-ico"><Icon size={20} /></span>
                  <span className="let-item-label">{m.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="app-stage">
          <div className="app-stage-head">
            <h2>{view === 'my' ? 'My Apps' : 'Browse Apps'}</h2>
            <span className="app-count">{apps.length} app{apps.length === 1 ? '' : 's'}</span>
          </div>
          <div className="app-grid">
            {apps.map((a) => (
              <div className="app-card" key={a.id}>
                <div className="app-card-top">
                  <LogoTile logo={a.logo} />
                  <div className="app-card-head">
                    <div className="app-card-name">{a.name}</div>
                    <div className="app-card-cat">{a.category} · {a.publisher}</div>
                  </div>
                </div>
                <div className="app-card-desc">{a.desc}</div>
                <div className="app-card-foot">
                  {a.installed
                    ? <span className="app-installed"><IcCheckCircle size={15} /> Installed</span>
                    : <button className="app-install">Install</button>}
                </div>
              </div>
            ))}
            {apps.length === 0 && <div className="app-empty">No apps match “{query}”.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

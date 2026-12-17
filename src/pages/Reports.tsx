import { useEffect, useState } from 'react'
import { api, type ReportsMenuItem } from '../api'
import {
  IcReports, IcSearch, IcList, IcClose, IcChevronDown,
  IcLineChart, IcAnalysis, IcCalendar, IcIdCard, IcProspector, IcTools, IcClock,
} from '../icons'

const MENU_ICON: Record<string, (p: { size?: number }) => JSX.Element> = {
  line: IcLineChart,
  bars: IcAnalysis,
  calendar: IcCalendar,
  analysis: IcAnalysis,
  idcard: IcIdCard,
  prospector: IcProspector,
  tools: IcTools,
  clock: IcClock,
}

export default function ReportsPage() {
  const [menu, setMenu] = useState<ReportsMenuItem[]>([])
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => { api.reports().then((r) => setMenu(r.menu)).catch(() => {}) }, [])

  const toggle = (id: string, expandable: boolean) => {
    if (!expandable) return
    setOpen((cur) => (cur === id ? null : id))
  }

  return (
    <div className="content">
      <div className="lettings">
        <div className="let-panel">
          <div className="ap-search-head">
            <IcReports size={20} />
            <span className="ap-search-title">Reports</span>
            <IcList size={18} />
            <IcClose size={18} />
          </div>
          <div className="ap-search-box">
            <input placeholder="Search for a power report" />
            <IcSearch size={16} />
          </div>

          <div className="let-menu">
            {menu.map((m) => {
              const Icon = MENU_ICON[m.icon] ?? IcLineChart
              const isOpen = open === m.id
              return (
                <div key={m.id} className={m.divider ? 'let-divider' : ''}>
                  <button className={'let-item' + (isOpen ? ' open' : '')} onClick={() => toggle(m.id, m.expandable)}>
                    <span className="let-item-ico"><Icon size={20} /></span>
                    <span className="let-item-label">{m.label}</span>
                    {m.expandable && <span className={'let-chev' + (isOpen ? ' up' : '')}><IcChevronDown size={16} /></span>}
                  </button>
                  {isOpen && (
                    <div className="let-sub let-sub-empty">
                      {m.empty ? 'No recent reports to list' : 'No items to list.'}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="let-stage">
          <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
            <IcReports size={54} />
            <p>Reports &amp; analysis.<br />Pick a report on the left.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

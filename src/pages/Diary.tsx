import { useEffect, useMemo, useState } from 'react'
import { api, type Diary } from '../api'
import { IcSearch, IcChevronDown, IcRefresh, IcPrint, IcExit, IcGear, IcArrowLeft, IcArrowRight } from '../icons'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// index of an hour label in the row list, for placing events
function toRow(hours: string[], time: string) {
  const h = time.slice(0, 2)
  return hours.findIndex((x) => x.startsWith(h))
}

export default function DiaryPage() {
  const [data, setData] = useState<Diary | null>(null)
  const [staff, setStaff] = useState<Record<string, boolean>>({})
  useEffect(() => {
    api.diary().then((d) => {
      setData(d)
      setStaff(Object.fromEntries(d.staff.map((s) => [s.id, s.enabled])))
    }).catch(() => {})
  }, [])

  const now = new Date()
  const mini = useMemo(() => buildMonth(now), [now.getFullYear(), now.getMonth()])
  const weekIsos = new Set(data?.week.map((w) => w.iso))

  if (!data) return <div className="content" />

  const colorFor = (id: string) => data.staff.find((s) => s.id === id)?.color ?? '#888'

  return (
    <div className="content">
      <div className="diary">
        <div className="diary-main">
          <div className="diary-bar">
            <div className="diary-zoom"><IcSearch size={15} /><IcChevronDown size={14} /></div>
          </div>
          <div className="diary-grid">
            <div className="diary-head-row">
              <div className="corner" />
              {data.week.map((d) => <div className="diary-col-head" key={d.iso}>{d.label}</div>)}
            </div>
            {data.hours.map((h, ri) => (
              <div className="diary-row" key={h}>
                <div className="diary-time">{h}</div>
                {data.week.map((d) => {
                  const ev = data.events.find(
                    (e) => e.day === d.index && staff[e.staffId] && toRow(data.hours, e.start) === ri,
                  )
                  return (
                    <div className={'diary-cell' + (h === 'Early' ? ' diary-early' : '')} key={d.iso}>
                      {ev && (
                        <div className="diary-event" style={{ background: colorFor(ev.staffId) }} title={ev.title}>
                          {ev.start} {ev.title}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <aside className="diary-rail">
          <div className="diary-rail-bar">
            <div className="tbtn"><IcRefresh /><span>Refresh</span></div>
            <div className="tbtn"><IcPrint /><span>Print</span></div>
            <div className="tbtn"><IcExit /><span>Exit</span></div>
          </div>

          <div className="minical">
            <div className="minical-head">
              <div className="nav-arrow"><IcArrowLeft /></div>
              <div className="title">{MONTHS[now.getMonth()]} {now.getFullYear()}</div>
              <div className="nav-arrow"><IcArrowRight /></div>
            </div>
            <div className="minical-grid">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div className="dow" key={d}>{d}</div>)}
              {mini.map((c, i) => {
                const cls = ['day']
                if (!c.cur) cls.push('muted')
                if (weekIsos.has(c.iso)) cls.push('inweek')
                if (c.iso === isoOf(now)) cls.push('today')
                return <div className={cls.join(' ')} key={i}>{c.day}</div>
              })}
            </div>
          </div>
          <div className="minical-jump">
            <span>Jump to:</span><a>Today</a><a>This Week</a><a>Next Week</a>
          </div>

          <div className="legend">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4>Display</h4><IcGear />
            </div>
            {data.staff.map((s) => (
              <label className="legend-item" key={s.id}>
                <span className="legend-dot" style={{ background: s.color }} />
                <input
                  type="checkbox"
                  checked={!!staff[s.id]}
                  onChange={(e) => setStaff((p) => ({ ...p, [s.id]: e.target.checked }))}
                />
                <span>{s.name}</span>
              </label>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}

function isoOf(d: Date) { return d.toISOString().slice(0, 10) }

function buildMonth(ref: Date) {
  const y = ref.getFullYear(), m = ref.getMonth()
  const first = new Date(y, m, 1)
  const startOffset = (first.getDay() + 6) % 7 // Monday-first
  const start = new Date(y, m, 1 - startOffset)
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return { day: d.getDate(), cur: d.getMonth() === m, iso: isoOf(d) }
  })
}

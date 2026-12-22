import { useCallback, useEffect, useState } from 'react'
import { api, type DiaryEvent, type Staff } from '../api'
import { isoDate } from '../format'
import { IcArrowLeft, IcArrowRight, IcRefresh } from '../icons'
import { confirmDelete, NewButton, report } from '../records'
import RecordDialog from '../RecordDialog'

const HOURS = ['Early', ...Array.from({ length: 12 }, (_, i) => `${String(i + 8).padStart(2, '0')}:00`)]
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const mondayOf = (d: Date) => addDays(d, -((d.getDay() + 6) % 7))
// Anything after the last hour shown goes in the last row, so no event is hidden.
const rowOf = (time: string) => Math.min(Math.max(Number(time.slice(0, 2)) - 7, 0), HOURS.length - 1)
const slot = (hour: number) => `${String(hour).padStart(2, '0')}:00`

type Form = { event?: DiaryEvent; initial?: Record<string, unknown> }

export default function DiaryPage() {
  const [day, setDay] = useState(() => new Date())
  const [events, setEvents] = useState<DiaryEvent[]>([])
  const [staff, setStaff] = useState<Staff[]>([])
  const [form, setForm] = useState<Form | null>(null)
  const [error, setError] = useState('')

  const monday = mondayOf(day)
  const week = Array.from({ length: 7 }, (_, i) => addDays(monday, i))
  const from = isoDate(week[0]), to = isoDate(week[6])
  const today = isoDate(new Date())

  const load = useCallback(() => api.list<DiaryEvent>('events', { from, to })
    .then((e) => { setEvents(e); setError('') }).catch((e) => setError(e.message)), [from, to])
  useEffect(() => { load() }, [load])
  useEffect(() => { api.staff().then(setStaff).catch((e) => setError(e.message)) }, [])

  const add = (date: string, row = 2) => {
    const hour = row ? row + 7 : 7
    setForm({ initial: { date, start: slot(hour), end: slot(hour + 1) } })
  }
  const remove = async (e: DiaryEvent) => {
    if (!confirmDelete(e.title)) return
    try { await api.remove('events', e.id); setForm(null); load() } catch (err) { report(err) }
  }
  const monthStart = mondayOf(new Date(day.getFullYear(), day.getMonth(), 1))
  const shiftMonth = (n: number) => setDay(new Date(day.getFullYear(), day.getMonth() + n, 1))

  return (
    <div className="content">
      <div className="diary">
        <div className="diary-main">
          <div className="diary-bar">
            <NewButton label="New appointment" onClick={() => add(today >= from && today <= to ? today : from)} />
            <button className="btn" aria-label="Previous week" onClick={() => setDay(addDays(day, -7))}><IcArrowLeft /></button>
            <button className="btn" aria-label="Next week" onClick={() => setDay(addDays(day, 7))}><IcArrowRight /></button>
            {error && <span className="dlg-msg" role="alert">{error}</span>}
          </div>
          <div className="diary-grid">
            <div className="diary-head-row">
              <div className="corner" />
              {week.map((d) => (
                <div className="diary-col-head" key={isoDate(d)}>{d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
              ))}
            </div>
            {HOURS.map((h, row) => (
              <div className="diary-row" key={h}>
                <div className="diary-time">{h}</div>
                {week.map((d) => {
                  const date = isoDate(d)
                  const here = events.filter((e) => e.date === date && rowOf(e.start) === row && staff.find((s) => s.id === e.staffId)?.enabled)
                  return (
                    <div className={'diary-cell' + (row ? '' : ' diary-early')} key={date} onClick={() => add(date, row)}>
                      {here.map((e) => (
                        <button className="diary-event" key={e.id} style={{ background: staff.find((s) => s.id === e.staffId)?.color }}
                          onClick={(ev) => { ev.stopPropagation(); setForm({ event: e }) }}>
                          {e.start} {e.title}
                        </button>
                      ))}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <aside className="diary-rail">
          <div className="diary-rail-bar"><button className="tbtn linkbtn" onClick={load}><IcRefresh /> Refresh</button></div>
          <div className="minical">
            <div className="minical-head">
              <button className="nav-arrow" aria-label="Previous month" onClick={() => shiftMonth(-1)}><IcArrowLeft /></button>
              <div className="title">{day.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</div>
              <button className="nav-arrow" aria-label="Next month" onClick={() => shiftMonth(1)}><IcArrowRight /></button>
            </div>
            <div className="minical-grid">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <div className="dow" key={d}>{d}</div>)}
              {Array.from({ length: 42 }, (_, i) => addDays(monthStart, i)).map((d) => {
                const iso = isoDate(d)
                const cls = ['day', d.getMonth() !== day.getMonth() && 'muted', iso >= from && iso <= to && 'inweek', iso === today && 'today']
                return <button className={cls.filter(Boolean).join(' ')} key={iso} onClick={() => setDay(d)}>{d.getDate()}</button>
              })}
            </div>
          </div>
          <div className="minical-jump">
            <span>Jump to:</span>
            <button className="linkbtn" onClick={() => setDay(new Date())}>This week</button>
            <button className="linkbtn" onClick={() => setDay(addDays(new Date(), 7))}>Next week</button>
          </div>
          <div className="legend">
            <h4>Display</h4>
            {staff.map((s) => (
              <label className="legend-item" key={s.id}>
                <span className="legend-dot" style={{ background: s.color }} />
                <input type="checkbox" checked={s.enabled}
                  onChange={(e) => setStaff((all) => all.map((x) => (x.id === s.id ? { ...x, enabled: e.target.checked } : x)))} />
                <span>{s.name}</span>
              </label>
            ))}
          </div>
        </aside>
      </div>
      {form && (
        <RecordDialog<DiaryEvent>
          resource="events" noun="appointment" record={form.event} initial={form.initial} staff={staff}
          onClose={() => setForm(null)}
          onSaved={() => { setForm(null); load() }}
          onDelete={form.event && (() => remove(form.event!))}
        />
      )}
    </div>
  )
}

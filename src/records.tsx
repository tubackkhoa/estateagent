import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Activity, type Resource, type Row } from './api'
import { fmtDate } from './format'
import { IcChevronDown, IcClose, IcPencil, IcPlusCircle, IcSearch } from './icons'
import RecordDialog from './RecordDialog'

export const confirmDelete = (what: string) => window.confirm(`Delete ${what}? This cannot be undone.`)
export const report = (e: unknown) => window.alert((e as Error).message)

// Loads a list, and reloads it when the search text changes or reload() is called.
export function useList<T>(resource: Resource, query = '') {
  const [items, setItems] = useState<T[] | null>(null)
  const [error, setError] = useState('')
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let live = true
    api.list<T>(resource, query.trim() ? { q: query } : {})
      .then((r) => { if (live) { setItems(r); setError('') } })
      .catch((e) => { if (live) setError(e.message) })
    return () => { live = false }
  }, [resource, query, tick])
  return { items: items ?? [], loaded: items !== null, error, reload: useCallback(() => setTick((t) => t + 1), []) }
}

// State shared by the pages that have a search list on the left and one open record.
export function useRecordPage<T extends Row>(resource: Resource, base: string, noun: string, title: (r: T) => string) {
  const { id } = useParams()
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const { items: list, loaded, error, reload } = useList<T>(resource, query)
  const [record, setRecord] = useState<T | null>(null)
  const [problem, setProblem] = useState('')
  const [form, setForm] = useState<'new' | 'edit' | null>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let live = true
    setProblem('')
    if (!id) { setRecord(null); return }
    api.get<T>(resource, id)
      .then((r) => { if (live) setRecord(r) })
      .catch((e) => { if (live) { setRecord(null); setProblem(e.message) } })
    return () => { live = false }
  }, [resource, id, tick])

  const refresh = () => { reload(); setTick((t) => t + 1) }
  const remove = async () => {
    if (!record || !confirmDelete(title(record))) return
    try { await api.remove(resource, record.id); reload(); nav(base) } catch (e) { report(e) }
  }

  return {
    id: Number(id), query, setQuery, list, loaded, record, refresh, remove,
    problem: error || problem,
    open: (rid: number) => nav(`${base}/${rid}`),
    add: () => setForm('new'),
    edit: () => setForm('edit'),
    dialog: form && (
      <RecordDialog<T>
        resource={resource} noun={noun} record={form === 'edit' ? record : null}
        onClose={() => setForm(null)}
        onSaved={(r) => { setForm(null); refresh(); nav(`${base}/${r.id}`) }}
      />
    ),
  }
}

export const NewButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <button className="new-btn" onClick={onClick}><IcPlusCircle size={16} /> {label}</button>
)

export const RecordActions = ({ cls, onEdit, onDelete }: { cls: string; onEdit: () => void; onDelete: () => void }) => (
  <>
    <button className={'ap-tb ' + cls} onClick={onEdit}><IcPencil /> Edit</button>
    <button className="ap-tb tb-danger" onClick={onDelete}><IcClose /> Delete</button>
  </>
)

export function ActivityFeed({ resource, id, items, onChange }: { resource: Resource; id: number; items: Activity[]; onChange: () => void }) {
  const [filter, setFilter] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { setNote(''); setFilter('') }, [resource, id])

  const shown = items.filter((a) => `${a.text} ${a.by}`.toLowerCase().includes(filter.toLowerCase()))
  const run = async (work: Promise<void>, after?: () => void) => {
    setBusy(true)
    try { await work; after?.(); onChange() } catch (e) { report(e) } finally { setBusy(false) }
  }
  const add = (e: FormEvent) => {
    e.preventDefault()
    if (note.trim()) run(api.addNote(resource, id, note), () => setNote(''))
  }

  return (
    <div className="ap-card ap-grow">
      <div className="ap-card-head"><span className="ap-feed-title">Activity Feed <IcChevronDown size={14} /></span></div>
      <form className="note-form" onSubmit={add}>
        <input aria-label="New note" placeholder="Add a note" maxLength={1000} value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="btn btn-primary" disabled={busy || !note.trim()}>Add</button>
      </form>
      <div className="ap-feed-filter">
        <input aria-label="Filter activity" placeholder="Type to filter activity" value={filter} onChange={(e) => setFilter(e.target.value)} />
        <IcSearch size={15} />
      </div>
      <div className="ap-feed">
        {shown.map((a) => (
          <div className="ap-feed-item" key={a.id}>
            <div className="ap-feed-text">{a.text}</div>
            <div className="ap-feed-meta">
              {fmtDate(a.stamp)} by {a.by}
              <button className="feed-del" disabled={busy} aria-label={`Delete note: ${a.text}`}
                onClick={() => confirmDelete('this activity entry') && run(api.removeNote(resource, id, a.id))}><IcClose size={13} /></button>
            </div>
          </div>
        ))}
        {!shown.length && <div className="ap-muted-center">{items.length ? 'Nothing matches that filter.' : 'No activity yet.'}</div>}
      </div>
    </div>
  )
}

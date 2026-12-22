import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { FIELDS, emptyValue, getPath, type Field } from '../shared/fields.ts'
import { api, ApiError, type Resource, type Row, type Staff } from './api'
import { isoDate } from './format'

export function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return (
    <dialog ref={ref} className="dlg" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose() }}>
      <h2 className="dlg-head">{title}</h2>
      {children}
    </dialog>
  )
}

type Values = Record<string, string | boolean>

const toInput = (f: Field, v: unknown): string | boolean =>
  f.type === 'bool' ? !!v : f.type === 'list' ? (v as string[]).join('\n') : String(v ?? '')

function fromInput(f: Field, v: string | boolean): unknown {
  if (f.type === 'number') return v === '' ? null : Number(v)
  if (f.type === 'list') return String(v).split('\n').map((x) => x.trim()).filter(Boolean)
  return v
}

// Add/edit form for any resource, built from shared/fields.ts.
export default function RecordDialog<T extends Row>({ resource, noun, record, initial, staff = [], onClose, onSaved, onDelete }: {
  resource: Resource
  noun: string
  record?: T | null
  initial?: Record<string, unknown>
  staff?: Staff[]
  onClose: () => void
  onSaved: (saved: T) => void
  onDelete?: () => void
}) {
  const fields = FIELDS[resource]
  const [start] = useState<Values>(() => Object.fromEntries(fields.map((f) => [f.key, toInput(f,
    record ? getPath(record, f.key)
      : initial?.[f.key] ?? (f.key === 'registered' ? isoDate(new Date()) : f.type === 'staff' ? staff[0]?.id : emptyValue(f)))])))
  const [values, setValues] = useState(start)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  const dirty = fields.some((f) => values[f.key] !== start[f.key])
  const close = () => { if (!dirty || window.confirm('Discard your changes?')) onClose() }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true); setMessage(''); setErrors({})
    // An edit sends only what changed, so it cannot undo someone else's edit to another field.
    const body = Object.fromEntries(fields.filter((f) => !record || values[f.key] !== start[f.key]).map((f) => [f.key, fromInput(f, values[f.key])]))
    try {
      onSaved(record ? await api.update<T>(resource, record.id, body) : await api.create<T>(resource, body))
    } catch (err) {
      const e = err as ApiError
      setMessage(e.message); setErrors(e.fields ?? {})
      const firstBad = fields.find((f) => e.fields?.[f.key])
      if (firstBad) form.current?.querySelector<HTMLElement>(`[name="${firstBad.key}"]`)?.focus()
      setBusy(false)
    }
  }

  return (
    <Dialog title={`${record ? 'Edit' : 'New'} ${noun}`} onClose={close}>
      <form ref={form} onSubmit={submit} noValidate className="dlg-form">
        <div className="dlg-fields">
          {fields.map((f) => {
            const id = `f-${f.key}`
            const v = values[f.key]
            const set = (x: string | boolean) => setValues((p) => ({ ...p, [f.key]: x }))
            const common = {
              id, name: f.key, 'aria-invalid': !!errors[f.key], 'aria-describedby': errors[f.key] ? id + '-e' : undefined,
            }
            const options = f.type === 'staff' ? staff.map((s) => [s.id, s.name]) : f.options?.map((o) => [o, o || 'Not set'])
            const wide = f.type === 'textarea' || f.type === 'list'
            return (
              <div key={f.key} className={'fld' + (wide ? ' fld-wide' : '') + (f.type === 'bool' ? ' fld-bool' : '')}>
                <label htmlFor={id}>{f.label}{f.required && <span className="fld-req"> (required)</span>}</label>
                {options ? (
                  <select {...common} value={v as string} onChange={(e) => set(e.target.value)}>
                    {options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                ) : wide ? (
                  <textarea {...common} rows={4} value={v as string} onChange={(e) => set(e.target.value)} />
                ) : f.type === 'bool' ? (
                  <input {...common} type="checkbox" checked={v as boolean} onChange={(e) => set(e.target.checked)} />
                ) : (
                  <input {...common} type={f.type} step={f.type === 'number' ? 'any' : undefined} value={v as string} onChange={(e) => set(e.target.value)} />
                )}
                {errors[f.key] && <div className="fld-err" id={id + '-e'}>{errors[f.key]}</div>}
              </div>
            )
          })}
        </div>
        <div className="dlg-foot">
          {onDelete && <button type="button" className="btn btn-danger" onClick={onDelete}>Delete</button>}
          <span className="dlg-msg" role="alert">{message}</span>
          <button type="button" className="btn" onClick={close}>Cancel</button>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </form>
    </Dialog>
  )
}

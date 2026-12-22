import { useState } from 'react'
import { api, type Landlord, type Tenancy } from '../api'
import { fmtDate, pounds } from '../format'
import {
  IcAnalysis, IcArrears, IcBalance, IcBank, IcChevronDown, IcClipboard, IcClock, IcInvoice, IcLettings,
  IcPercent, IcReceipt, IcReports, IcSearch, IcUndo,
} from '../icons'
import { lettingsMenu } from '../menus'
import { confirmDelete, NewButton, report, useList } from '../records'
import RecordDialog from '../RecordDialog'
import Thumb from '../Thumb'

const MENU_ICON: Record<string, (p: { size?: number }) => JSX.Element> = {
  clock: IcClock, clipboard: IcClipboard, invoice: IcInvoice, balance: IcBalance, bank: IcBank, arrears: IcArrears,
  undo: IcUndo, receipt: IcReceipt, percent: IcPercent, chart: IcReports, analysis: IcAnalysis,
}
type Form = { resource: 'landlords' | 'tenancies'; record?: Landlord | Tenancy }

export default function LettingsPage() {
  const [open, setOpen] = useState('landlords')
  const [query, setQuery] = useState('')
  const [form, setForm] = useState<Form | null>(null)
  const landlords = useList<Landlord>('landlords', query)
  const tenancies = useList<Tenancy>('tenancies', query)
  const current = lettingsMenu.find((m) => m.id === open)!
  const reload = () => { landlords.reload(); tenancies.reload() }

  const remove = async (resource: Form['resource'], id: number, name: string) => {
    if (!confirmDelete(name)) return
    try { await api.remove(resource, id); reload() } catch (e) { report(e) }
  }
  const actions = (resource: Form['resource'], record: Landlord | Tenancy, name: string) => (
    <td className="tbl-act">
      <button className="linkbtn" aria-label={`Edit ${name}`} onClick={() => setForm({ resource, record })}>Edit</button>
      <button className="linkbtn link-danger" aria-label={`Delete ${name}`} onClick={() => remove(resource, record.id, name)}>Delete</button>
    </td>
  )

  return (
    <div className="content">
      <div className="lettings">
        <div className="let-panel">
          <div className="ap-search-head"><IcLettings size={20} /><span className="ap-search-title">Lettings</span></div>
          <div className="ap-search-box">
            <input aria-label="Search" placeholder="Search for a landlord or tenancy" value={query} onChange={(e) => setQuery(e.target.value)} />
            <IcSearch size={16} />
          </div>
          <div className="let-menu">
            {lettingsMenu.map((m) => {
              const Icon = MENU_ICON[m.icon] ?? IcClock
              const count = { landlords: landlords.items.length, tenancies: tenancies.items.length }[m.id]
              return (
                <button key={m.id} className={'let-item' + (open === m.id ? ' open' : '')} onClick={() => setOpen(m.id)}>
                  <span className="let-item-ico"><Icon size={20} /></span>
                  <span className="let-item-label">{m.label}{count !== undefined && ` (${count})`}</span>
                  {m.expandable && <span className="let-chev let-right"><IcChevronDown size={16} /></span>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="app-stage">
          <div className="app-stage-head">
            <h2>{current.label}</h2>
            {open === 'landlords' && <NewButton label="New landlord" onClick={() => setForm({ resource: 'landlords' })} />}
            {open === 'tenancies' && <NewButton label="New tenancy" onClick={() => setForm({ resource: 'tenancies' })} />}
          </div>
          {(landlords.error || tenancies.error) && <div className="dlg-msg" role="alert">{landlords.error || tenancies.error}</div>}
          {open === 'landlords' && (
            <table className="tbl">
              <thead><tr><th>Name</th><th>E-mail</th><th>Phone</th><th /></tr></thead>
              <tbody>
                {landlords.items.map((l) => <tr key={l.id}><td>{l.name}</td><td>{l.email || '—'}</td><td>{l.phone || '—'}</td>{actions('landlords', l, l.name)}</tr>)}
                {landlords.loaded && !landlords.items.length && <tr><td colSpan={4} className="ap-empty">No landlords to list.</td></tr>}
              </tbody>
            </table>
          )}
          {open === 'tenancies' && (
            <table className="tbl">
              <thead><tr><th /><th>Property</th><th>Tenant</th><th>Status</th><th>Rent</th><th>Dates</th><th /></tr></thead>
              <tbody>
                {tenancies.items.map((t) => (
                  <tr key={t.id}>
                    <td><Thumb img={t.img} small /></td><td>{t.property}</td><td>{t.tenant}</td><td>{t.status}</td><td>{pounds(t.rent)} p/m</td>
                    <td>{t.startDate || t.endDate ? `${fmtDate(t.startDate) || '…'} – ${fmtDate(t.endDate) || '…'}` : '—'}</td>
                    {actions('tenancies', t, t.property)}
                  </tr>
                ))}
                {tenancies.loaded && !tenancies.items.length && <tr><td colSpan={7} className="ap-empty">No tenancies to list.</td></tr>}
              </tbody>
            </table>
          )}
          {open !== 'landlords' && open !== 'tenancies' && <div className="app-empty">This part of the demo has no data yet.</div>}
        </div>
      </div>
      {form && (
        <RecordDialog
          resource={form.resource} noun={form.resource === 'landlords' ? 'landlord' : 'tenancy'} record={form.record}
          onClose={() => setForm(null)} onSaved={() => { setForm(null); reload() }}
        />
      )}
    </div>
  )
}

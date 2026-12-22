import type { Company } from '../api'
import { fmtDate } from '../format'
import CompanyPeople from './CompanyPeople'
import { ActivityFeed, NewButton, RecordActions, useRecordPage } from '../records'
import {
  IcBriefcase, IcCheckCircle, IcChevronDown, IcContact, IcGlobe, IcJournal, IcLetters, IcMail,
  IcPencil, IcPhone, IcPin, IcPrint, IcSearch,
} from '../icons'

export default function CompanyPage() {
  const p = useRecordPage<Company>('companies', '/company', 'company', (r) => r.name)
  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={p.query} setQuery={p.setQuery} list={p.list} activeId={p.id} onPick={p.open} onNew={p.add} />
        {p.record
          ? <CompanyRecord c={p.record} onEdit={p.edit} onDelete={p.remove} onChange={p.refresh} />
          : <EmptyRecord problem={p.problem} />}
      </div>
      {p.dialog}
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick, onNew,
}: {
  query: string; setQuery: (s: string) => void; list: Company[]; activeId?: number; onPick: (id: number) => void; onNew: () => void
}) {
  return (
    <div className="ap-search cm-search">
      <div className="ap-search-head">
        <IcBriefcase size={20} />
        <span className="ap-search-title">Company</span>
        <NewButton label="New" onClick={onNew} />
      </div>
      <div className="ap-search-box">
        <input placeholder="Search for a company" value={query} onChange={(e) => setQuery(e.target.value)} />
        <IcSearch size={16} />
      </div>
      <div className="ap-recent">
        <IcChevronDown size={14} />
        <span>Recent Companies ({list.length})</span>
      </div>
      <div className="ap-list">
        {list.map((c) => (
          <button key={c.id} className={'ap-list-item' + (c.id === activeId ? ' active cm-active' : '')} onClick={() => onPick(c.id)}>
            <div className="ap-name cm-name">{c.name}</div>
            <div className="ap-contact"><IcBriefcase size={13} /> {c.role}{c.branch && ` · ${c.branch}`}</div>
            <div className="ap-contact"><IcPhone size={13} /> {c.contacts.telephone || '—'}</div>
          </button>
        ))}
        {list.length === 0 && <div className="cm-empty">No companies to list.</div>}
      </div>
    </div>
  )
}

function EmptyRecord({ problem }: { problem: string }) {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcBriefcase size={54} />
        <p>{problem || 'Select a company to open its record.'}</p>
      </div>
    </div>
  )
}

type RecordProps = { c: Company; onEdit: () => void; onDelete: () => void; onChange: () => void }

function CompanyRecord({ c, onEdit, onDelete, onChange }: RecordProps) {
  const title = [c.name, c.branch].filter(Boolean).join(' — ')
  return (
    <div className="ap-record cm-record">
      <div className="cm-head">{title} - Registered {fmtDate(c.registered)} - {c.ref}</div>

      <div className="ap-toolbar cm-toolbar">
        <button className="ap-tb cm-tb"><IcContact /> People</button>
        <button className="ap-tb cm-tb"><IcJournal /> Journal</button>
        <div className="ap-tb-spacer" />
        <button className="ap-tb cm-tb"><IcPrint /> Print</button>
        <button className="ap-tb cm-tb"><IcLetters /> Letters</button>
        <RecordActions cls="cm-tb" onEdit={onEdit} onDelete={onDelete} />
      </div>

      <div className="ap-cols">
        {/* ---- Column 1 ---- */}
        <div className="ap-col">
          <div className="ap-card">
            <div className="cm-name-lg">{c.name}</div>
            {c.branch && <div className="cm-branch">{c.branch}</div>}
            <div className="cm-regrow"><span className="ap-clabel">Company Reg</span><span className="ap-cval">{c.companyRegNo}</span></div>
            <div className="cm-regrow"><span className="ap-clabel">VAT Reg</span><span className="ap-cval">{c.vatRegNo}</span></div>
          </div>

          <div className="ap-card ap-contacts">
            <div className="ap-crow"><span className="ap-clabel">Telephone</span><span className="ap-cval">{c.contacts.telephone}</span><IcPhone size={14} /></div>
            <div className="ap-crow"><span className="ap-clabel">E-mail</span><span className="ap-cval ap-ellipsis">{c.contacts.email}</span><IcMail size={14} /></div>
            <div className="ap-crow"><span className="ap-clabel">Website</span><span className="ap-cval ap-ellipsis">{c.contacts.website}</span><IcGlobe size={14} /></div>
          </div>

          <div className="ap-card cm-addr">
            <div className="ap-card-head"><span>Address</span><IcPin size={15} /></div>
            <div className="cm-addr-lines">
              {[c.address.line1, c.address.line2, c.address.town, c.address.postcode, c.address.country].filter(Boolean).map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          </div>
        </div>

        {/* ---- Column 2 ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Status</span><button className="ap-neg cm-active-dd"><IcCheckCircle /> {c.status} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Type</span><a className="ap-link">{c.role}</a></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><button className="ap-edit" aria-label="Edit relationships" onClick={onEdit}><IcPencil /></button></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{c.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{c.relationships.keyContact}</a></div>
          </div>

          <CompanyPeople company={c} onChange={onChange} />
        </div>

        {/* ---- Column 3 ---- */}
        <div className="ap-col">
          <ActivityFeed resource="companies" id={c.id} items={c.activity} onChange={onChange} />
        </div>
      </div>
    </div>
  )
}

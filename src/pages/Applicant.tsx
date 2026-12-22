import type { Applicant } from '../api'
import { fmtDate } from '../format'
import { ActivityFeed, NewButton, RecordActions, useRecordPage } from '../records'
import {
  IcApplicant, IcCalendar, IcCheckCircle, IcChevronDown, IcDiary, IcDots, IcJournal, IcLetters,
  IcMail, IcMatch, IcPencil, IcPhone, IcPrint, IcQuestion, IcSearch, IcTenancy,
} from '../icons'

export default function ApplicantPage() {
  const p = useRecordPage<Applicant>('applicants', '/applicant', 'applicant', (r) => r.name)
  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={p.query} setQuery={p.setQuery} list={p.list} activeId={p.id} onPick={p.open} onNew={p.add} />
        {p.record
          ? <ApplicantRecord a={p.record} onEdit={p.edit} onDelete={p.remove} onChange={p.refresh} />
          : <EmptyRecord problem={p.problem} />}
      </div>
      {p.dialog}
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick, onNew,
}: {
  query: string
  setQuery: (s: string) => void
  list: Applicant[]
  activeId?: number
  onPick: (id: number) => void; onNew: () => void
}) {
  return (
    <div className="ap-search">
      <div className="ap-search-head">
        <IcApplicant size={20} />
        <span className="ap-search-title">Applicant</span>
        <NewButton label="New" onClick={onNew} />
      </div>
      <div className="ap-search-box">
        <input placeholder="Search for an applicant" value={query} onChange={(e) => setQuery(e.target.value)} />
        <IcSearch size={16} />
      </div>
      <div className="ap-recent">
        <IcChevronDown size={14} />
        <span>Recent Applicants ({list.length})</span>
      </div>
      <div className="ap-list">
        {list.map((a) => (
          <button
            key={a.id}
            className={'ap-list-item' + (a.id === activeId ? ' active' : '')}
            onClick={() => onPick(a.id)}
          >
            <div className="ap-name">
              {a.name} <span className="ap-price">(£{a.requirement.rentFrom.toLocaleString()} to £{a.requirement.rentTo.toLocaleString()} p/m)</span>
            </div>
            <div className="ap-contact"><IcPhone size={13} /> {a.contacts.mobile || a.contacts.home || '—'}</div>
            <div className="ap-contact"><IcMail size={13} /> {a.contacts.email || '—'}</div>
          </button>
        ))}
        {list.length === 0 && <div className="ap-empty">No applicants match “{query}”.</div>}
      </div>
    </div>
  )
}

function EmptyRecord({ problem }: { problem: string }) {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcApplicant size={54} />
        <p>{problem || 'Select an applicant to open their record.'}</p>
      </div>
    </div>
  )
}

type RecordProps = { a: Applicant; onEdit: () => void; onDelete: () => void; onChange: () => void }

function ApplicantRecord({ a, onEdit, onDelete, onChange }: RecordProps) {
  const money = (n: number) => n.toLocaleString()
  return (
    <div className="ap-record">
      <div className="ap-rec-head">
        <button className="ap-quicklist"><IcSearch size={15} /> Quick List</button>
        <div className="ap-rec-title">{a.name} - Registered {fmtDate(a.registered)} - {a.ref}</div>
      </div>

      <div className="ap-toolbar">
        <button className="ap-tb"><IcMatch /> Match</button>
        <button className="ap-tb"><IcJournal /> Journal</button>
        <button className="ap-tb"><IcTenancy /> Tenancy</button>
        <button className="ap-tb"><IcDiary size={18} /> Viewing</button>
        <button className="ap-tb ap-tb-more"><IcDots /></button>
        <div className="ap-tb-spacer" />
        <button className="ap-tb"><IcPrint /> Print</button>
        <button className="ap-tb"><IcLetters /> Letters</button>
        <RecordActions cls="" onEdit={onEdit} onDelete={onDelete} />
      </div>

      <div className="ap-cols">
        {/* ---- Column 1: contact ---- */}
        <div className="ap-col">
          <div className="ap-card">
            <div className="ap-type-row">
              <label className="ap-radio"><input type="radio" checked={a.type === 'Individual'} readOnly /> Individual</label>
              <label className="ap-radio"><input type="radio" checked={a.type === 'Company'} readOnly /> Company</label>
              <span className="ap-type-ico"><IcApplicant size={18} /></span>
            </div>
            <div className="ap-name-row">
              <span className="ap-fieldlabel">Title</span>
              <span className="ap-fieldlabel">Initials</span>
              <input className="ap-name-input" value={a.name} readOnly />
            </div>
            <div className="ap-badges">
              <span className="ap-badge">{a.identityCheck ? <IcCheckCircle size={15} /> : <IcQuestion size={15} />} Identity Check</span>
              <span className="ap-badge">{a.marketingConsent ? <IcCheckCircle size={15} /> : <IcQuestion size={15} />} Marketing Consent</span>
            </div>
          </div>

          <div className="ap-card ap-contacts">
            <div className="ap-crow"><span className="ap-clabel">Mobile</span><span className={a.contacts.mobile ? 'ap-cval' : 'ap-cadd'}>{a.contacts.mobile || 'Add ...'}</span></div>
            <div className="ap-crow"><span className="ap-clabel">Home</span><span className="ap-cval">{a.contacts.home || '—'}</span><IcPhone size={14} /></div>
            <div className="ap-crow"><span className="ap-clabel">E-mail</span><span className="ap-cval ap-ellipsis">{a.contacts.email}</span><IcMail size={14} /></div>
            <button className="ap-cadd-row" onClick={onEdit}><IcPencil size={15} /> Edit details</button>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Extra Applicants</span><button className="ap-edit" aria-label="Edit extra applicants" onClick={onEdit}><IcPencil /></button></div>
            <div className="ap-muted-center">
              {a.extraApplicants.length ? a.extraApplicants.join(', ') : 'No extra applicants ...'}
            </div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><button className="ap-edit" aria-label="Edit relationships" onClick={onEdit}><IcPencil /></button></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{a.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{a.relationships.keyContact}</a></div>
          </div>
        </div>

        {/* ---- Column 2: status + requirements ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Active</span><span className="ap-date"><span>{fmtDate(a.active) || '/  /'}</span><IcCalendar /></span><button className="ap-neg"><IcCheckCircle /> {a.negotiator} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Status</span><a className="ap-link">{a.status}</a></div>
            <div className="ap-srow"><span className="ap-sk">Source</span><a className="ap-link">{a.source}</a></div>
            <div className="ap-srow"><span className="ap-sk">Next call</span><span className="ap-date"><span>{fmtDate(a.nextCall) || '/  /'}</span><IcCalendar /></span><span className="ap-set">set <IcChevronDown size={13} /></span></div>
            <div className="ap-srow"><span className="ap-sk">Archive in</span><input className="ap-archive" value={a.archiveIn} readOnly /><span className="ap-set">weeks <IcChevronDown size={13} /></span></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Requirements</span><button className="ap-edit" aria-label="Edit" onClick={onEdit}><IcPencil /></button></div>
            <div className="ap-rent">
              <span>Rent</span>
              <input className="ap-rent-in" value={`£${money(a.requirement.rentFrom)}`} readOnly />
              <span>to</span>
              <input className="ap-rent-in" value={`£${money(a.requirement.rentTo)}`} readOnly />
              <button className="ap-period">{a.requirement.period} <IcChevronDown size={13} /></button>
            </div>
          </div>

          <div className="ap-card ap-grow">
            <div className="ap-card-head"><span>Requirement Notes</span><button className="ap-edit" aria-label="Edit" onClick={onEdit}><IcPencil /></button></div>
            <div className={a.requirementNotes ? '' : 'ap-muted'}>{a.requirementNotes || 'Enter requirement notes'}</div>
          </div>
        </div>

        {/* ---- Column 3: activity feed ---- */}
        <div className="ap-col">
          <ActivityFeed resource="applicants" id={a.id} items={a.activity} onChange={onChange} />
        </div>
      </div>
    </div>
  )
}

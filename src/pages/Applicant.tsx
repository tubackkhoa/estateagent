import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Applicant, type ApplicantListItem } from '../api'
import {
  IcSearch, IcApplicant, IcList, IcClose, IcChevronDown, IcPhone, IcMail,
  IcMatch, IcJournal, IcTenancy, IcDiary, IcDots, IcPrint, IcLetters, IcSave, IcExit,
  IcPencil, IcPlusCircle, IcFilter, IcCalendar, IcQuestion, IcCheckCircle, IcUser,
} from '../icons'

export default function ApplicantPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [list, setList] = useState<ApplicantListItem[]>([])
  const [record, setRecord] = useState<Applicant | null>(null)

  useEffect(() => { api.applicants(query).then((r) => setList(r.applicants)).catch(() => {}) }, [query])
  useEffect(() => {
    if (id) api.applicant(id).then(setRecord).catch(() => setRecord(null))
    else setRecord(null)
  }, [id])

  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel
          query={query}
          setQuery={setQuery}
          list={list}
          activeId={id}
          onPick={(aid) => nav(`/applicant/${aid}`)}
        />
        {record ? <ApplicantRecord a={record} /> : <EmptyRecord />}
      </div>
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick,
}: {
  query: string
  setQuery: (s: string) => void
  list: ApplicantListItem[]
  activeId?: string
  onPick: (id: string) => void
}) {
  return (
    <div className="ap-search">
      <div className="ap-search-head">
        <IcApplicant size={20} />
        <span className="ap-search-title">Applicant</span>
        <IcList size={18} />
        <IcClose size={18} />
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
              {a.name} <span className="ap-price">(£{a.priceFrom.toLocaleString()} to £{a.priceTo.toLocaleString()} p/m)</span>
            </div>
            <div className="ap-contact"><IcPhone size={13} /> {a.phone || '—'}</div>
            <div className="ap-contact"><IcMail size={13} /> {a.email}</div>
          </button>
        ))}
        {list.length === 0 && <div className="ap-empty">No applicants match “{query}”.</div>}
      </div>
    </div>
  )
}

function EmptyRecord() {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcApplicant size={54} />
        <p>Select an applicant to open their record.</p>
      </div>
    </div>
  )
}

function ApplicantRecord({ a }: { a: Applicant }) {
  const money = (n: number) => n.toLocaleString()
  return (
    <div className="ap-record">
      <div className="ap-rec-head">
        <button className="ap-quicklist"><IcSearch size={15} /> Quick List</button>
        <div className="ap-rec-title">{a.name} - Registered {a.registered} - {a.ref}</div>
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
        <button className="ap-tb ap-tb-icon"><IcSave /></button>
        <button className="ap-tb ap-tb-icon"><IcExit /></button>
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
              <span className="ap-badge"><IcQuestion size={15} /> Identity Check</span>
              <span className="ap-badge"><IcQuestion size={15} /> Marketing Consent <IcChevronDown size={13} /></span>
            </div>
          </div>

          <div className="ap-card ap-contacts">
            <div className="ap-crow"><span className="ap-clabel">Mobile</span><span className={a.contacts.mobile ? 'ap-cval' : 'ap-cadd'}>{a.contacts.mobile || 'Add ...'}</span></div>
            <div className="ap-crow"><span className="ap-clabel">Home</span><span className="ap-cval">{a.contacts.home || '—'}</span><IcPhone size={14} /></div>
            <div className="ap-crow"><span className="ap-clabel">E-mail</span><span className="ap-cval ap-ellipsis">{a.contacts.email}</span><IcMail size={14} /></div>
            <div className="ap-cadd-row"><IcPlusCircle size={15} /> Add another</div>
          </div>

          <div className="ap-card ap-none">None</div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Extra Applicants</span><IcPlusCircle /></div>
            <div className="ap-muted-center">
              {a.extraApplicants.length ? a.extraApplicants.join(', ') : 'No extra applicants ...'}
            </div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><IcPlusCircle /></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{a.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{a.relationships.keyContact}</a></div>
          </div>
        </div>

        {/* ---- Column 2: status + requirements ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Active</span><span className="ap-date"><span>{a.active || '/  /'}</span><IcCalendar /></span><button className="ap-neg"><IcCheckCircle /> {a.negotiator} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Status</span><a className="ap-link">{a.status}</a></div>
            <div className="ap-srow"><span className="ap-sk">Source</span><a className="ap-link">{a.source}</a></div>
            <div className="ap-srow"><span className="ap-sk">Next call</span><span className="ap-date"><span>{a.nextCall}</span><IcCalendar /></span><span className="ap-set">set <IcChevronDown size={13} /></span></div>
            <div className="ap-srow"><span className="ap-sk">Archive in</span><input className="ap-archive" value={a.archiveIn} readOnly /><span className="ap-set">weeks <IcChevronDown size={13} /></span></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Requirements</span><button className="ap-edit"><IcPencil /></button></div>
            <div className="ap-rent">
              <span>Rent</span>
              <input className="ap-rent-in" value={`£${money(a.requirement.rentFrom)}`} readOnly />
              <span>to</span>
              <input className="ap-rent-in" value={`£${money(a.requirement.rentTo)}`} readOnly />
              <button className="ap-period">{a.requirement.period} <IcChevronDown size={13} /></button>
            </div>
          </div>

          <div className="ap-card ap-grow">
            <div className="ap-card-head"><span>Requirement Notes</span><button className="ap-edit"><IcPencil /></button></div>
            <div className={a.requirementNotes ? '' : 'ap-muted'}>{a.requirementNotes || 'Enter requirement notes'}</div>
          </div>
        </div>

        {/* ---- Column 3: activity feed ---- */}
        <div className="ap-col">
          <div className="ap-card ap-grow">
            <div className="ap-card-head">
              <span className="ap-feed-title">Activity Feed <IcChevronDown size={14} /></span>
              <span className="ap-feed-actions"><IcFilter /><IcPlusCircle /></span>
            </div>
            <div className="ap-feed-filter"><input placeholder="Type to filter activity" /><IcSearch size={15} /></div>
            <div className="ap-feed">
              {a.activity.map((it, i) => (
                <div className="ap-feed-item" key={i}>
                  <div className="ap-feed-text">
                    {it.date}{it.time ? ` ${it.time}` : ''} - {it.text}
                  </div>
                  <div className="ap-feed-meta">{it.stamp} by {it.by}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

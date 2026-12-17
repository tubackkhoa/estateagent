import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Company, type CompanyListItem } from '../api'
import {
  IcSearch, IcBriefcase, IcList, IcClose, IcChevronDown, IcPhone, IcMail, IcGlobe, IcPin,
  IcJournal, IcPrint, IcLetters, IcSave, IcExit, IcPlusCircle, IcFilter, IcCheckCircle, IcContact,
} from '../icons'

export default function CompanyPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [list, setList] = useState<CompanyListItem[]>([])
  const [record, setRecord] = useState<Company | null>(null)

  useEffect(() => { api.companies(query).then((r) => setList(r.companies)).catch(() => {}) }, [query])
  useEffect(() => {
    if (id) api.company(id).then(setRecord).catch(() => setRecord(null))
    else setRecord(null)
  }, [id])

  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={query} setQuery={setQuery} list={list} activeId={id} onPick={(cid) => nav(`/company/${cid}`)} />
        {record ? <CompanyRecord c={record} onPerson={(pid) => nav(`/contact/${pid}`)} /> : <EmptyRecord hasAny={list.length > 0} />}
      </div>
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick,
}: {
  query: string; setQuery: (s: string) => void; list: CompanyListItem[]; activeId?: string; onPick: (id: string) => void
}) {
  return (
    <div className="ap-search cm-search">
      <div className="ap-search-head">
        <IcBriefcase size={20} />
        <span className="ap-search-title">Company</span>
        <IcList size={18} />
        <IcClose size={18} />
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
            <div className="ap-contact"><IcBriefcase size={13} /> {c.role} · {c.town}</div>
            <div className="ap-contact"><IcPhone size={13} /> {c.telephone}</div>
          </button>
        ))}
        {list.length === 0 && <div className="cm-empty">No recent companies to list</div>}
      </div>
    </div>
  )
}

function EmptyRecord({ hasAny }: { hasAny: boolean }) {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcBriefcase size={54} />
        <p>{hasAny ? 'Select a company to open its record.' : 'No company records yet.'}</p>
      </div>
    </div>
  )
}

function CompanyRecord({ c, onPerson }: { c: Company; onPerson: (id: string) => void }) {
  const title = [c.name, c.branch].filter(Boolean).join(' — ')
  return (
    <div className="ap-record cm-record">
      <div className="cm-head">{title} - Registered {c.registered} - {c.ref}</div>

      <div className="ap-toolbar cm-toolbar">
        <button className="ap-tb cm-tb"><IcContact /> People</button>
        <button className="ap-tb cm-tb"><IcJournal /> Journal</button>
        <div className="ap-tb-spacer" />
        <button className="ap-tb cm-tb"><IcPrint /> Print</button>
        <button className="ap-tb cm-tb"><IcLetters /> Letters</button>
        <button className="ap-tb cm-tb ap-tb-icon"><IcSave /></button>
        <button className="ap-tb cm-tb ap-tb-icon"><IcExit /></button>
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
            <div className="ap-card-head"><span>Relationships</span><IcPlusCircle /></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{c.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{c.relationships.keyContact}</a></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>People ({c.people.length})</span><IcPlusCircle /></div>
            {c.people.map((p) => (
              <button key={p.id} className="cm-person" onClick={() => onPerson(p.id)}>
                <span className="cm-person-ico"><IcContact size={16} /></span>
                <span className="cm-person-name">{p.name}</span>
                <span className="cm-person-role">{p.role}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ---- Column 3 ---- */}
        <div className="ap-col">
          <div className="ap-card ap-grow">
            <div className="ap-card-head">
              <span className="ap-feed-title">Activity Feed <IcChevronDown size={14} /></span>
              <span className="ap-feed-actions"><IcFilter /><IcPlusCircle /></span>
            </div>
            <div className="ap-feed-filter"><input placeholder="Type to filter activity" /><IcSearch size={15} /></div>
            <div className="ap-feed">
              {c.activity.map((it, i) => (
                <div className="ap-feed-item" key={i}>
                  <div className="ap-feed-text">{it.stamp} {it.text}</div>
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

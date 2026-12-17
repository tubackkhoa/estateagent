import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Contact, type ContactListItem } from '../api'
import {
  IcSearch, IcContact, IcList, IcClose, IcChevronDown, IcPhone, IcMail,
  IcMerge, IcJournal, IcPrint, IcLetters, IcSave, IcExit,
  IcPlusCircle, IcFilter, IcCalendar, IcQuestion, IcCheckCircle, IcLock, IcBox,
} from '../icons'

export default function ContactPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [list, setList] = useState<ContactListItem[]>([])
  const [record, setRecord] = useState<Contact | null>(null)

  useEffect(() => { api.contactsList(query).then((r) => setList(r.contacts)).catch(() => {}) }, [query])
  useEffect(() => {
    if (id) api.contact(id).then(setRecord).catch(() => setRecord(null))
    else setRecord(null)
  }, [id])

  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={query} setQuery={setQuery} list={list} activeId={id} onPick={(cid) => nav(`/contact/${cid}`)} />
        {record ? <ContactRecord c={record} /> : <EmptyRecord />}
      </div>
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick,
}: {
  query: string; setQuery: (s: string) => void; list: ContactListItem[]; activeId?: string; onPick: (id: string) => void
}) {
  return (
    <div className="ap-search ct-search">
      <div className="ap-search-head">
        <IcContact size={20} />
        <span className="ap-search-title">Contact</span>
        <IcList size={18} />
        <IcClose size={18} />
      </div>
      <div className="ap-search-box">
        <input placeholder="Search for a contact" value={query} onChange={(e) => setQuery(e.target.value)} />
        <IcSearch size={16} />
      </div>
      <div className="ap-recent">
        <IcChevronDown size={14} />
        <span>Recent Contacts ({list.length})</span>
      </div>
      <div className="ap-list">
        {list.map((c) => (
          <button key={c.id} className={'ap-list-item' + (c.id === activeId ? ' active ct-active' : '')} onClick={() => onPick(c.id)}>
            <div className="ap-name ct-name">{c.name}</div>
            <div className="ap-contact"><IcPhone size={13} /> {c.phone || '—'}</div>
            <div className="ap-contact"><IcMail size={13} /> {c.email}</div>
          </button>
        ))}
        {list.length === 0 && <div className="ap-empty">No contacts match “{query}”.</div>}
      </div>
    </div>
  )
}

function EmptyRecord() {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcContact size={54} />
        <p>Select a contact to open their record.</p>
      </div>
    </div>
  )
}

function ContactRecord({ c }: { c: Contact }) {
  return (
    <div className="ap-record ct-record">
      <div className="ct-head">{c.name} - Registered {c.registered} - {c.ref}</div>

      <div className="ct-tabbar">
        <button className="ct-tab active">Contact</button>
        <button className="ct-tab">Categories &amp; Mailings</button>
        <button className="ct-tab">Employment</button>
        <div className="ap-tb-spacer" />
        <button className="ap-tb ct-tb"><IcMerge /> Merges/Duplicates</button>
        <button className="ap-tb ct-tb"><IcJournal /> Journal</button>
        <button className="ap-tb ct-tb"><IcPrint /> Print</button>
        <button className="ap-tb ct-tb"><IcLetters /> Letters</button>
        <button className="ap-tb ct-tb ap-tb-icon"><IcSave /></button>
        <button className="ap-tb ct-tb ap-tb-icon"><IcExit /></button>
      </div>

      <div className="ap-cols">
        {/* ---- Column 1 ---- */}
        <div className="ap-col">
          <div className="ap-card">
            <div className="ct-name-row">
              <input className="ct-title" value={c.title} readOnly />
              <input className="ct-first" value={c.first} readOnly />
              <input className="ct-last" value={c.last} readOnly />
              <IcList size={16} />
            </div>
            <div className="ap-badges">
              <span className="ap-badge"><IcQuestion size={15} /> Identity Check</span>
              <span className="ap-badge"><IcQuestion size={15} /> Marketing Consent <IcChevronDown size={13} /></span>
            </div>
          </div>

          <div className="ap-card ap-contacts">
            <div className="ap-crow"><span className="ap-clabel">Mobile</span><span className={c.contacts.mobile ? 'ap-cval' : 'ap-cadd'}>{c.contacts.mobile || 'Add ...'}</span><IcPhone size={14} /></div>
            <div className="ap-crow"><span className="ap-clabel">Home</span><span className={c.contacts.home ? 'ap-cval' : 'ap-cadd'}>{c.contacts.home || 'Add ...'}</span></div>
            <div className="ap-crow"><span className="ap-clabel">E-mail</span><span className="ap-cval ap-ellipsis">{c.contacts.email}</span><IcMail size={14} /></div>
            <div className="ap-cadd-row"><IcPlusCircle size={15} /> Add another</div>
          </div>

          <div className="ap-card ct-address">
            <div className="ct-addr-tabs">
              <button className="ct-addr-tab active">Primary <IcChevronDown size={12} /></button>
              <button className="ct-addr-tab">Secondary</button>
              <button className="ct-addr-tab">Work</button>
            </div>
            <input className="ct-addr-in" placeholder="Flat or house name" value={c.address.flat} readOnly />
            <div className="ct-addr-two">
              <input className="ct-addr-in" placeholder="House no" value={c.address.houseNo} readOnly />
              <input className="ct-addr-in" placeholder="Address 1" value={c.address.address1} readOnly />
            </div>
            <div className="ct-addr-two">
              <input className="ct-addr-in" placeholder="Postcode" value={c.address.postcode} readOnly />
              <button className="pr-dd ct-country">{c.address.country} <IcChevronDown size={13} /></button>
            </div>
          </div>
        </div>

        {/* ---- Column 2 ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Status</span><button className="ap-neg ct-active-dd"><IcCheckCircle /> {c.status} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Source</span><a className="ap-link">{c.source || 'Select ...'}</a></div>
            <div className="ap-srow"><span className="ap-sk">Bank Details</span><a className="ap-link">{c.bankDetails || 'Enter details ...'}</a></div>
            <div className="ap-srow"><span className="ap-sk">Correspondence</span><label className="pr-sub ct-corr"><input type="checkbox" checked={c.correspondence} readOnly /> Private &amp; confidential</label></div>
            <div className="ap-srow"><span className="ap-sk">Date of Birth</span><span className="ap-date"><span>{c.dateOfBirth || '/  /'}</span><IcCalendar /></span></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><IcPlusCircle /></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{c.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{c.relationships.keyContact}</a></div>
            <div className="ct-access"><IcLock size={14} /> {c.access} <IcChevronDown size={13} /></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Activity ({c.linkedActivity.length})</span><IcPlusCircle /></div>
            {c.linkedActivity.map((it, i) => (
              <div className="ct-link" key={i}>
                <span className="ct-link-ico">{it.type === 'idchecks' ? <IcCheckCircle /> : <IcBox />}</span>
                <span className={it.type === 'idchecks' ? 'ct-link-dim' : ''}>{it.text}</span>
              </div>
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

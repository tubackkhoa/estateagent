import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, type Property, type PropertyListItem } from '../api'
import {
  IcSearch, IcProperty, IcList, IcClose, IcChevronDown, IcPicture,
  IcMatch, IcJournal, IcOffers, IcDots, IcPrint, IcLetters, IcCloud, IcSave, IcExit,
  IcPencil, IcPlusCircle, IcFilter, IcCalendar, IcPin, IcCheckCircle, IcApps,
} from '../icons'

// Deterministic gradient thumbnail for a property card (no real photos available).
const THUMBS = [
  'linear-gradient(135deg,#9aa7b0,#c3ccd2)',
  'linear-gradient(135deg,#c9b89a,#e7dcc6)',
  'linear-gradient(135deg,#9db7a6,#cfe0d4)',
  'linear-gradient(135deg,#b0a0b8,#d8cbe0)',
  'linear-gradient(135deg,#a9b6c4,#d2dbe4)',
  'linear-gradient(135deg,#c2a89a,#e3d2c6)',
]
function Thumb({ hasImage, img, size = 'card' }: { hasImage: boolean; img: number; size?: 'card' | 'small' }) {
  const cls = size === 'card' ? 'pr-thumb' : 'pr-thumb pr-thumb-sm'
  if (!hasImage) return <div className={cls + ' pr-thumb-empty'}><IcPicture size={size === 'card' ? 30 : 26} /></div>
  return <div className={cls} style={{ background: THUMBS[(img - 1) % THUMBS.length] }} />
}

export default function PropertyPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [list, setList] = useState<PropertyListItem[]>([])
  const [record, setRecord] = useState<Property | null>(null)

  useEffect(() => { api.properties(query).then((r) => setList(r.properties)).catch(() => {}) }, [query])
  useEffect(() => {
    if (id) api.property(id).then(setRecord).catch(() => setRecord(null))
    else setRecord(null)
  }, [id])

  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={query} setQuery={setQuery} list={list} activeId={id} onPick={(pid) => nav(`/property/${pid}`)} />
        {record ? <PropertyRecord p={record} /> : <EmptyRecord />}
      </div>
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick,
}: {
  query: string; setQuery: (s: string) => void; list: PropertyListItem[]; activeId?: string; onPick: (id: string) => void
}) {
  return (
    <div className="ap-search pr-search">
      <div className="ap-search-head">
        <IcProperty size={20} />
        <span className="ap-search-title">Property</span>
        <IcList size={18} />
        <IcClose size={18} />
      </div>
      <div className="ap-search-box">
        <input placeholder="Search for a property" value={query} onChange={(e) => setQuery(e.target.value)} />
        <IcSearch size={16} />
      </div>
      <div className="pr-quicklinks">
        <div className="pr-qlink"><IcApps size={18} /> Development and Land Sites</div>
        <div className="pr-qlink pr-qlink-dim"><IcSearch size={16} /> Key Management</div>
      </div>
      <div className="ap-recent">
        <IcChevronDown size={14} />
        <span>Recent Properties ({list.length})</span>
      </div>
      <div className="ap-list">
        {list.map((p) => (
          <button key={p.id} className={'pr-list-item' + (p.id === activeId ? ' active' : '')} onClick={() => onPick(p.id)}>
            <Thumb hasImage={p.hasImage} img={p.img} />
            <div className="pr-list-body">
              <div className="pr-line1">{p.line1}</div>
              <div className="pr-status">{p.statusShort}</div>
              <div className="pr-vendor">{p.vendor}</div>
            </div>
          </button>
        ))}
        {list.length === 0 && <div className="ap-empty">No properties match “{query}”.</div>}
      </div>
    </div>
  )
}

function EmptyRecord() {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcProperty size={54} />
        <p>Select a property to open its record.</p>
      </div>
    </div>
  )
}

function PropertyRecord({ p }: { p: Property }) {
  const left = p.attributes.filter((_, i) => i % 2 === 0)
  const right = p.attributes.filter((_, i) => i % 2 === 1)
  return (
    <div className="ap-record pr-record">
      <div className="ap-rec-head pr-head">
        <button className="ap-quicklist pr-quicklist"><IcSearch size={15} /> Quick List</button>
        <div className="ap-rec-title">{p.address} - Registered {p.registered} - {p.ref}</div>
      </div>

      <div className="ap-toolbar pr-toolbar">
        <button className="ap-tb pr-tb"><IcMatch /> Match</button>
        <button className="ap-tb pr-tb"><IcJournal /> Journal</button>
        <button className="ap-tb pr-tb"><IcOffers /> Offers</button>
        <button className="ap-tb pr-tb ap-tb-more"><IcDots /></button>
        <div className="ap-tb-spacer" />
        <button className="ap-tb pr-tb"><IcPrint /> Details</button>
        <button className="ap-tb pr-tb"><IcLetters /> Letters</button>
        <button className="ap-tb pr-tb"><IcCloud /> Apps</button>
        <button className="ap-tb pr-tb ap-tb-icon"><IcSave /></button>
        <button className="ap-tb pr-tb ap-tb-icon"><IcExit /></button>
      </div>

      <div className="ap-cols">
        {/* ---- Column 1 ---- */}
        <div className="ap-col">
          <div className="ap-card pr-addr">
            <a className="pr-addr-link">{p.address}</a>
            <div className="pr-latlong"><span className="ap-clabel">Lat/Long</span><a className="ap-link">{p.latLong}</a><IcPin size={15} /></div>
          </div>

          <div className="ap-card">
            <div className="pr-vendor-head"><span>Vendor</span><a className="ap-link">{p.vendor}</a></div>
            <div className="ap-crow"><span className="ap-clabel">Mobile</span><span className="ap-cadd">Add ...</span></div>
            <div className="ap-crow"><span className="ap-clabel">Home</span><span className="ap-cadd">Add ...</span></div>
          </div>

          <div className="ap-card">
            <div className="ap-srow"><span className="ap-sk">Next call</span><span className="ap-date"><span>/  /</span><IcCalendar /></span><span className="ap-set">set <IcChevronDown size={13} /></span></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><IcPlusCircle /></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{p.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{p.relationships.keyContact}</a></div>
          </div>

          <div className="ap-card pr-pics">
            <Thumb hasImage={p.hasImage} img={p.img} size="small" />
            <a className="ap-link">View pictures</a>
          </div>
        </div>

        {/* ---- Column 2 ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Active</span><button className="ap-neg pr-active"><IcCheckCircle /> {p.marketType} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Status</span><button className="pr-dd">{p.status} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Agency</span><button className="pr-dd">{p.agency} <IcChevronDown size={13} /></button><label className="pr-sub"><input type="checkbox" readOnly /> Sub agents</label></div>
            <div className="ap-srow"><span className="ap-sk">Disposal</span><button className="pr-dd">{p.disposal} <IcChevronDown size={13} /></button></div>
          </div>

          <div className="pr-tabs">
            <button className="pr-tab active">Pre-Instruction</button>
            <button className="pr-tab">AI Descriptions</button>
            <button className="pr-tab">Marketing</button>
          </div>

          <div className="ap-card pr-price-card">
            <div className="pr-price-row"><button className="pr-dd pr-dd-sm">Asking Price <IcChevronDown size={13} /></button><input className="pr-price-in" value={`£${p.askingPrice.toLocaleString()}`} readOnly /></div>
            <div className="pr-price-row"><button className="pr-dd pr-dd-sm">Commission <IcChevronDown size={13} /></button><input className="pr-price-in" value={`${p.commission}  %`} readOnly /><span className="pr-fin-tab">Financial</span></div>
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Attributes</span><button className="ap-edit"><IcPencil /></button></div>
            <div className="pr-attrs">
              <ul>{left.map((a) => <li key={a}>{a}</li>)}</ul>
              <ul>{right.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
            <div className="pr-attr-tabs"><span className="pr-fin-tab">EPC</span><span className="pr-fin-tab">Rooms</span></div>
          </div>

          <div className="ap-card pr-desc">{p.description}</div>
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
              {p.activity.map((it, i) => (
                <div className="ap-feed-item" key={i}>
                  <div className="ap-feed-text">{it.stamp} {it.text}</div>
                  <div className="ap-feed-meta">{it.stamp} by {it.by}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="ap-card pr-notes">
            <span className="pr-notes-k">Notes</span>
            <span className="ap-muted pr-notes-v">Enter general notes</span>
            <button className="ap-edit"><IcPencil /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

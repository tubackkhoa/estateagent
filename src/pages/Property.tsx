import type { Property } from '../api'
import { fmtDate } from '../format'
import Thumb from '../Thumb'
import { ActivityFeed, NewButton, RecordActions, useRecordPage } from '../records'
import {
  IcApps, IcCheckCircle, IcChevronDown, IcCloud, IcDots, IcJournal, IcLetters, IcMatch, IcOffers,
  IcPencil, IcPin, IcPrint, IcProperty, IcSearch,
} from '../icons'

export default function PropertyPage() {
  const p = useRecordPage<Property>('properties', '/property', 'property', (r) => r.line1)
  return (
    <div className="content">
      <div className="applicant">
        <SearchPanel query={p.query} setQuery={p.setQuery} list={p.list} activeId={p.id} onPick={p.open} onNew={p.add} />
        {p.record
          ? <PropertyRecord p={p.record} onEdit={p.edit} onDelete={p.remove} onChange={p.refresh} />
          : <EmptyRecord problem={p.problem} />}
      </div>
      {p.dialog}
    </div>
  )
}

function SearchPanel({
  query, setQuery, list, activeId, onPick, onNew,
}: {
  query: string; setQuery: (s: string) => void; list: Property[]; activeId?: number; onPick: (id: number) => void; onNew: () => void
}) {
  return (
    <div className="ap-search pr-search">
      <div className="ap-search-head">
        <IcProperty size={20} />
        <span className="ap-search-title">Property</span>
        <NewButton label="New" onClick={onNew} />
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
            <Thumb img={p.img} />
            <div className="pr-list-body">
              <div className="pr-line1">{p.line1}</div>
              <div className="pr-status">{[p.status, p.priceLabel].filter(Boolean).join(' - ')}</div>
              <div className="pr-vendor">{p.vendor}</div>
            </div>
          </button>
        ))}
        {list.length === 0 && <div className="ap-empty">No properties match “{query}”.</div>}
      </div>
    </div>
  )
}

function EmptyRecord({ problem }: { problem: string }) {
  return (
    <div className="ap-record ap-record-empty">
      <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
        <IcProperty size={54} />
        <p>{problem || 'Select a property to open its record.'}</p>
      </div>
    </div>
  )
}

type RecordProps = { p: Property; onEdit: () => void; onDelete: () => void; onChange: () => void }

function PropertyRecord({ p, onEdit, onDelete, onChange }: RecordProps) {
  const left = p.attributes.filter((_, i) => i % 2 === 0)
  const right = p.attributes.filter((_, i) => i % 2 === 1)
  return (
    <div className="ap-record pr-record">
      <div className="ap-rec-head pr-head">
        <button className="ap-quicklist pr-quicklist"><IcSearch size={15} /> Quick List</button>
        <div className="ap-rec-title">{p.address} - Registered {fmtDate(p.registered)} - {p.ref}</div>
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
        <RecordActions cls="pr-tb" onEdit={onEdit} onDelete={onDelete} />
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
          </div>

          <div className="ap-card">
            <div className="ap-card-head"><span>Relationships</span><button className="ap-edit" aria-label="Edit relationships" onClick={onEdit}><IcPencil /></button></div>
            <div className="ap-rel"><span className="ap-rel-k">Main Office</span><a className="ap-link">{p.relationships.mainOffice}</a></div>
            <div className="ap-rel"><span className="ap-rel-k">Key Contact</span><a className="ap-link">{p.relationships.keyContact}</a></div>
          </div>

          <div className="ap-card pr-pics">
            <Thumb img={p.img} small />
            <button className="ap-link linkbtn" onClick={onEdit}>Change thumbnail</button>
          </div>
        </div>

        {/* ---- Column 2 ---- */}
        <div className="ap-col">
          <div className="ap-card ap-status">
            <div className="ap-srow"><span className="ap-sk">Active</span><button className="ap-neg pr-active"><IcCheckCircle /> {p.marketType} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Status</span><button className="pr-dd">{p.status} <IcChevronDown size={13} /></button></div>
            <div className="ap-srow"><span className="ap-sk">Agency</span><button className="pr-dd">{p.agency} <IcChevronDown size={13} /></button></div>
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
            <div className="ap-card-head"><span>Attributes</span><button className="ap-edit" aria-label="Edit" onClick={onEdit}><IcPencil /></button></div>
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
          <ActivityFeed resource="properties" id={p.id} items={p.activity} onChange={onChange} />

          <div className="ap-card pr-notes">
            <span className="pr-notes-k">Notes</span>
            <span className={'pr-notes-v' + (p.notes ? '' : ' ap-muted')}>{p.notes || 'Enter general notes'}</span>
            <button className="ap-edit" aria-label="Edit" onClick={onEdit}><IcPencil /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

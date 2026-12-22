import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api, type Company, type Contact } from '../api'
import { IcClose, IcContact, IcPlusCircle } from '../icons'
import { confirmDelete, report, useList } from '../records'
import { Dialog } from '../RecordDialog'

export default function CompanyPeople({ company, onChange }: { company: Company; onChange: () => void }) {
  const [adding, setAdding] = useState(false)
  const unlink = async (id: number, name: string) => {
    if (!confirmDelete(`the link to ${name}`)) return
    try { await api.unlinkPerson(company.id, id); onChange() } catch (e) { report(e) }
  }
  return (
    <div className="ap-card">
      <div className="ap-card-head">
        <span>People ({company.people.length})</span>
        <button className="ap-edit" aria-label="Add a person" onClick={() => setAdding(true)}><IcPlusCircle /></button>
      </div>
      {company.people.map((p) => (
        <div key={p.id} className="cm-person">
          <span className="cm-person-ico"><IcContact size={16} /></span>
          <Link className="cm-person-name" to={`/contact/${p.id}`}>{p.name}</Link>
          <span className="cm-person-role">{p.role}</span>
          <button className="feed-del" aria-label={`Remove ${p.name}`} onClick={() => unlink(p.id, p.name)}><IcClose size={13} /></button>
        </div>
      ))}
      {adding && <AddPerson companyId={company.id} onClose={() => setAdding(false)} onSaved={() => { setAdding(false); onChange() }} />}
    </div>
  )
}

function AddPerson({ companyId, onClose, onSaved }: { companyId: number; onClose: () => void; onSaved: () => void }) {
  const { items: contacts } = useList<Contact>('contacts')
  const [contactId, setContactId] = useState('')
  const [role, setRole] = useState('')
  const [error, setError] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    try { await api.linkPerson(companyId, Number(contactId), role); onSaved() } catch (err) { setError((err as Error).message) }
  }
  return (
    <Dialog title="Add a person" onClose={onClose}>
      <form className="dlg-form" onSubmit={submit}>
        <div className="dlg-fields">
          <div className="fld"><label htmlFor="pc">Contact</label>
            <select id="pc" required value={contactId} onChange={(e) => setContactId(e.target.value)}>
              <option value="">Choose a contact</option>
              {contacts.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select></div>
          <div className="fld"><label htmlFor="pr">Role</label>
            <input id="pr" required maxLength={100} value={role} onChange={(e) => setRole(e.target.value)} /></div>
        </div>
        <div className="dlg-foot">
          <span className="dlg-msg" role="alert">{error}</span>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary">Add</button>
        </div>
      </form>
    </Dialog>
  )
}

import { NavLink, Route, Routes } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api, setSignedOutHandler, type User } from './api'
import {
  IcUser, IcExit, IcOrganiser, IcDiary, IcApplicant, IcProperty,
  IcLettings, IcContact, IcCompany, IcReports, IcApps,
} from './icons'
import Organiser from './pages/Organiser'
import DiaryPage from './pages/Diary'
import ApplicantPage from './pages/Applicant'
import PropertyPage from './pages/Property'
import LettingsPage from './pages/Lettings'
import ContactPage from './pages/Contact'
import CompanyPage from './pages/Company'
import ReportsPage from './pages/Reports'
import AppsPage from './pages/Apps'
import { report } from './records'
import Login from './pages/Login'

const navItems = [
  { to: '/', label: 'Organiser', Icon: IcOrganiser, end: true },
  { to: '/diary', label: 'Diary', Icon: IcDiary },
  { to: '/applicant', label: 'Applicant', Icon: IcApplicant },
  { to: '/property', label: 'Property', Icon: IcProperty },
  { to: '/lettings', label: 'Lettings', Icon: IcLettings },
  { to: '/contact', label: 'Contact', Icon: IcContact },
  { to: '/company', label: 'Company', Icon: IcCompany },
  { to: '/reports', label: 'Reports', Icon: IcReports },
  { to: '/apps', label: 'Apps', Icon: IcApps },
]

export default function App() {
  // undefined while we find out, null when signed out
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [offline, setOffline] = useState('')

  useEffect(() => {
    setSignedOutHandler(() => setUser(null))
    api.session().then((r) => setUser(r.user)).catch((e) => { if (e.status !== 401) setOffline(e.message) })
  }, [])

  const signOut = () => { api.logout().then(() => setUser(null)).catch(report) }

  if (user === undefined) return <div className="page-msg" role="status">{offline || 'Loading…'}</div>
  if (!user) return <Login onSignedIn={setUser} />

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-user">
          <div className="avatar"><IcUser size={46} /></div>
          <div className="name">{user.name}</div>
          <div className="office">{user.office}</div>
          <button className="signout" onClick={signOut}><IcExit size={14} /> Sign out</button>
        </div>
        <div className="nav-items">
          {navItems.map(({ to, label, Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
              <Icon /><span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="main">
        <div className="titlebar">
          <span>Estate Agent</span>
        </div>
        <Routes>
          <Route path="/" element={<Organiser />} />
          <Route path="/diary" element={<DiaryPage />} />
          <Route path="/applicant" element={<ApplicantPage />} />
          <Route path="/applicant/:id" element={<ApplicantPage />} />
          <Route path="/property" element={<PropertyPage />} />
          <Route path="/property/:id" element={<PropertyPage />} />
          <Route path="/lettings" element={<LettingsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact/:id" element={<ContactPage />} />
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/company/:id" element={<CompanyPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="*" element={<div className="page-msg">That page does not exist.</div>} />
        </Routes>
      </div>
    </div>
  )
}

import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api, type Session } from './api'
import {
  IcSearch, IcDoc, IcMail, IcUser, IcOrganiser, IcDiary, IcApplicant, IcProperty,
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
import Placeholder from './pages/Placeholder'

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
  const [session, setSession] = useState<Session | null>(null)
  const loc = useLocation()

  useEffect(() => {
    api.session().then(setSession).catch(() => {})
  }, [])

  const user = session?.user ?? { name: 'Demo User', office: 'Demo Estates' }
  const title = navItems.find((n) => (n.end ? loc.pathname === '/' : loc.pathname.startsWith(n.to)))?.label

  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-top">
          <IcSearch /><IcDoc /><IcMail />
        </div>
        <div className="nav-user">
          <div className="avatar"><IcUser size={46} /></div>
          <div className="name">{user.name}</div>
          <div className="office">{user.office}</div>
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
          <span>Reapit</span>
          <div className="win-controls">
            <span>&#8211;</span><span>&#9633;</span><span>&#10005;</span>
          </div>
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
          <Route path="*" element={<Placeholder title={title ?? 'Reapit'} />} />
        </Routes>
      </div>
    </div>
  )
}

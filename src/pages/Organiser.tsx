import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, type OrgGroup } from '../api'
import { IcApplicant, IcOrganiser, IcProperty } from '../icons'

export default function Organiser() {
  const nav = useNavigate()
  const [groups, setGroups] = useState<OrgGroup[]>([])
  const [error, setError] = useState('')
  useEffect(() => { api.organiser().then((r) => setGroups(r.groups)).catch((e) => setError(e.message)) }, [])

  return (
    <>
      <div className="toolbar"><div className="layout-pick"><IcOrganiser size={18} /><span>Power Organiser</span></div></div>
      <div className="content">
        {error && <div className="page-msg" role="alert">{error}</div>}
        <div className="organiser">
          <div className="organiser-grid">
            {groups.map((g) => (
              <div className="tile" key={g.id}>
                <div className="tile-head">{g.title}</div>
                <div className="tile-rows">
                  {g.rows.map((r) => (
                    <button className="tile-row" key={r.label} onClick={() => nav('/' + g.icon)}>
                      <span className={'ico-' + g.icon}>{g.icon === 'property' ? <IcProperty size={20} /> : <IcApplicant size={20} />}</span>
                      <span className="label">{r.label}</span>
                      <span className="count">{r.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

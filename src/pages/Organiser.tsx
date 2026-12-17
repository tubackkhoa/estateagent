import { useEffect, useState } from 'react'
import { api, type Organiser as OrgData } from '../api'
import { IcOrganiser, IcChevronDown, IcGear, IcHelp, IcExit, IcProperty, IcApplicant } from '../icons'

export default function Organiser() {
  const [data, setData] = useState<OrgData | null>(null)
  useEffect(() => { api.organiser().then(setData).catch(() => {}) }, [])

  return (
    <>
      <div className="toolbar">
        <div className="layout-pick">
          <IcOrganiser size={18} />
          <span>Layout: {data?.layout ?? 'Reapit Let/PM Power Organiser'}</span>
          <IcChevronDown />
        </div>
        <div className="spacer" />
        <div className="tbtn"><IcGear /><span>Settings</span></div>
        <div className="tbtn"><IcHelp /></div>
        <div className="tbtn"><IcExit /></div>
      </div>

      <div className="content">
        <div className="organiser">
          <div className="organiser-grid">
            {data?.groups.map((g) => (
              <div className="tile" key={g.id}>
                <div className="tile-head">{g.title}</div>
                <div className="tile-rows">
                  {g.rows.map((r) => (
                    <div className="tile-row" key={r.label}>
                      <span className={g.icon === 'property' ? 'ico-property' : 'ico-applicant'}>
                        {g.icon === 'property' ? <IcProperty size={20} /> : <IcApplicant size={20} />}
                      </span>
                      <span className="label">{r.label}</span>
                      <span className="count">{r.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="side-tabs">
            {data?.sideTabs.map((t) => (
              <div className="side-tab" key={t}>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import { api, type Lettings } from '../api'
import {
  IcLettings, IcSearch, IcList, IcClose, IcChevronDown, IcMail, IcPicture,
  IcClock, IcClipboard, IcInvoice, IcBalance, IcBank, IcArrears, IcUndo, IcReceipt, IcPercent, IcReports, IcAnalysis,
} from '../icons'

const MENU_ICON: Record<string, (p: { size?: number }) => JSX.Element> = {
  clock: IcClock,
  clipboard: IcClipboard,
  invoice: IcInvoice,
  balance: IcBalance,
  bank: IcBank,
  arrears: IcArrears,
  undo: IcUndo,
  receipt: IcReceipt,
  percent: IcPercent,
  chart: IcReports,
  analysis: IcAnalysis,
}

const THUMBS = [
  'linear-gradient(135deg,#9aa7b0,#c3ccd2)',
  'linear-gradient(135deg,#c9b89a,#e7dcc6)',
  'linear-gradient(135deg,#9db7a6,#cfe0d4)',
  'linear-gradient(135deg,#b0a0b8,#d8cbe0)',
  'linear-gradient(135deg,#a9b6c4,#d2dbe4)',
  'linear-gradient(135deg,#c2a89a,#e3d2c6)',
]

export default function LettingsPage() {
  const [data, setData] = useState<Lettings | null>(null)
  const [open, setOpen] = useState<string | null>('landlords')
  useEffect(() => { api.lettings().then(setData).catch(() => {}) }, [])

  const toggle = (id: string, expandable: boolean) => {
    if (!expandable) return
    setOpen((cur) => (cur === id ? null : id))
  }

  return (
    <div className="content">
      <div className="lettings">
        <div className="let-panel">
          <div className="ap-search-head">
            <IcLettings size={20} />
            <span className="ap-search-title">Lettings</span>
            <IcList size={18} />
            <IcClose size={18} />
          </div>
          <div className="ap-search-box">
            <input placeholder="Search for a landlord or tenancy" />
            <IcSearch size={16} />
          </div>

          <div className="let-menu">
            {data?.menu.map((m) => {
              const Icon = MENU_ICON[m.icon] ?? IcClock
              const isOpen = open === m.id
              return (
                <div key={m.id}>
                  <button className={'let-item' + (isOpen ? ' open' : '')} onClick={() => toggle(m.id, m.expandable)}>
                    <span className="let-item-ico"><Icon size={20} /></span>
                    <span className="let-item-label">{m.label}</span>
                    {m.expandable && <span className={'let-chev' + (isOpen ? ' up' : '')}><IcChevronDown size={16} /></span>}
                  </button>

                  {isOpen && m.id === 'landlords' && (
                    <div className="let-sub">
                      {data?.landlords.map((l) => (
                        <div className="let-landlord" key={l.id}>
                          <div className="let-ll-name">{l.name}</div>
                          <div className="let-ll-mail"><IcMail size={13} /> {l.email}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {isOpen && m.id === 'tenancies' && (
                    <div className="let-sub">
                      {data?.tenancies.map((t) => (
                        <div className="let-tenancy" key={t.id}>
                          <div className="let-ten-thumb" style={{ background: THUMBS[(t.img - 1) % THUMBS.length] }} />
                          <div className="let-ten-body">
                            <div className="let-ten-prop">{t.property}</div>
                            <div className="let-ten-status">{t.status} - {t.rent}</div>
                            <div className="let-ten-tenant">{t.tenant}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {isOpen && m.id !== 'landlords' && m.id !== 'tenancies' && (
                    <div className="let-sub let-sub-empty">No recent items.</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="let-stage">
          <div style={{ textAlign: 'center', color: '#9aa0a5' }}>
            <IcLettings size={54} />
            <p>Lettings &amp; property management hub.<br />Pick an item on the left.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

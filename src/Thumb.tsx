import { IcPicture } from './icons'

const COLOURS = [
  'linear-gradient(135deg,#9aa7b0,#c3ccd2)', 'linear-gradient(135deg,#c9b89a,#e7dcc6)',
  'linear-gradient(135deg,#9db7a6,#cfe0d4)', 'linear-gradient(135deg,#b0a0b8,#d8cbe0)',
  'linear-gradient(135deg,#a9b6c4,#d2dbe4)', 'linear-gradient(135deg,#c2a89a,#e3d2c6)',
]

// Stand-in for a property photo; img 0 means there is none.
export default function Thumb({ img, small }: { img: number; small?: boolean }) {
  const cls = 'pr-thumb' + (small ? ' pr-thumb-sm' : '')
  if (!img) return <div className={cls + ' pr-thumb-empty'}><IcPicture size={small ? 26 : 30} /></div>
  return <div className={cls} style={{ background: COLOURS[Math.floor(img - 1) % COLOURS.length] }} />
}

export const fmtDate = (iso: string) => iso.replace(/^(\d{4})-(\d\d)-(\d\d)/, '$3/$2/$1')
export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const pounds = (n: number) => `£${n.toLocaleString('en-GB')}`

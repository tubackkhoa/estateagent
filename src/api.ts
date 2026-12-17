const base = '/api'

async function get<T>(path: string): Promise<T> {
  const r = await fetch(base + path)
  if (!r.ok) throw new Error(`${path} -> ${r.status}`)
  return r.json()
}

export type OrgRow = { label: string; count: number }
export type OrgGroup = { id: string; title: string; icon: 'property' | 'applicant'; rows: OrgRow[] }
export type Organiser = { layout: string; groups: OrgGroup[]; sideTabs: string[] }

export type DiaryStaff = { id: string; name: string; color: string; enabled: boolean }
export type DiaryEvent = { id: string; staffId: string; day: number; start: string; end: string; title: string; type: string }
export type WeekDay = { index: number; label: string; iso: string }
export type Diary = { week: WeekDay[]; hours: string[]; staff: DiaryStaff[]; events: DiaryEvent[] }

export type Session = { user: { name: string; office: string }; layout: string }

export type ApplicantListItem = {
  id: string; name: string; priceFrom: number; priceTo: number; phone: string; email: string
}
export type ActivityItem = { date: string; time: string; text: string; stamp: string; by: string }
export type Applicant = {
  id: string; ref: string; name: string; type: string; registered: string
  identityCheck: boolean; marketingConsent: boolean
  contacts: { mobile: string; home: string; email: string }
  active: string; negotiator: string; status: string; source: string
  nextCall: string; archiveIn: number
  requirement: { rentFrom: number; rentTo: number; period: string }
  requirementNotes: string
  extraApplicants: string[]
  relationships: { mainOffice: string; keyContact: string }
  activity: ActivityItem[]
}

export type PropertyListItem = {
  id: string; line1: string; statusShort: string; vendor: string; hasImage: boolean; img: number
}
export type Property = {
  id: string; ref: string; registered: string; line1: string; address: string; latLong: string
  hasImage: boolean; img: number
  marketType: string; status: string; statusShort: string
  vendor: string; price: number; priceLabel: string
  agency: string; disposal: string; askingPrice: number; commission: number
  attributes: string[]; description: string
  relationships: { mainOffice: string; keyContact: string }
  activity: { text: string; stamp: string; by: string }[]
}

export type LettingsMenuItem = { id: string; label: string; icon: string; expandable: boolean }
export type Landlord = { id: string; name: string; email: string }
export type Tenancy = { id: string; property: string; status: string; rent: string; tenant: string; img: number }
export type Lettings = { menu: LettingsMenuItem[]; landlords: Landlord[]; tenancies: Tenancy[] }

export type ContactListItem = { id: string; name: string; phone: string; email: string }
export type Contact = {
  id: string; ref: string; title: string; first: string; last: string; name: string; registered: string
  identityCheck: boolean; marketingConsent: boolean
  contacts: { mobile: string; home: string; email: string }
  address: { flat: string; houseNo: string; address1: string; postcode: string; country: string }
  status: string; source: string; bankDetails: string; correspondence: boolean; dateOfBirth: string
  relationships: { mainOffice: string; keyContact: string }
  access: string
  linkedActivity: { type: string; text: string }[]
  activity: { text: string; stamp: string; by: string }[]
}

export type CompanyListItem = { id: string; name: string; role: string; telephone: string; town: string }
export type Company = {
  id: string; ref: string; name: string; branch: string; registered: string
  companyRegNo: string; vatRegNo: string
  contacts: { telephone: string; email: string; website: string }
  address: { line1: string; line2: string; town: string; postcode: string; country: string }
  status: string; role: string
  relationships: { mainOffice: string; keyContact: string }
  people: { id: string; name: string; role: string }[]
  activity: { text: string; stamp: string; by: string }[]
}

export const api = {
  session: () => get<Session>('/session'),
  organiser: () => get<Organiser>('/organiser'),
  diary: () => get<Diary>('/diary'),
  applicants: (q?: string) => get<{ applicants: ApplicantListItem[] }>('/applicants' + (q ? `?q=${encodeURIComponent(q)}` : '')),
  applicant: (id: string) => get<Applicant>(`/applicants/${id}`),
  properties: (q?: string) => get<{ properties: PropertyListItem[] }>('/properties' + (q ? `?q=${encodeURIComponent(q)}` : '')),
  property: (id: string) => get<Property>(`/properties/${id}`),
  lettings: () => get<Lettings>('/lettings'),
  contactsList: (q?: string) => get<{ contacts: ContactListItem[] }>('/contacts' + (q ? `?q=${encodeURIComponent(q)}` : '')),
  contact: (id: string) => get<Contact>(`/contacts/${id}`),
  companies: (q?: string) => get<{ companies: CompanyListItem[] }>('/companies' + (q ? `?q=${encodeURIComponent(q)}` : '')),
  company: (id: string) => get<Company>(`/companies/${id}`),
  reports: () => get<{ menu: ReportsMenuItem[] }>('/reports'),
  apps: (opts?: { q?: string; installed?: boolean }) => {
    const p = new URLSearchParams()
    if (opts?.q) p.set('q', opts.q)
    if (opts?.installed) p.set('installed', 'true')
    const qs = p.toString()
    return get<AppsResponse>('/apps' + (qs ? `?${qs}` : ''))
  },
}

export type ReportsMenuItem = {
  id: string; label: string; icon: string; expandable: boolean; divider?: boolean; empty?: boolean
}

export type AppLogo = { bg: string; fg: string; glyph: string }
export type AppItem = {
  id: string; name: string; publisher: string; category: string
  installed: boolean; installedOn?: string; desc: string; logo: AppLogo
}
export type AppsMenuItem = { id: string; label: string; icon: string; expandable?: boolean }
export type AppsResponse = { menu: AppsMenuItem[]; apps: AppItem[]; recent: AppItem[] }

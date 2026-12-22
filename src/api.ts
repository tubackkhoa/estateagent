import type { Resource } from '../shared/fields.ts'

export type { Resource }
export type User = { name: string; office: string }
export type OrgGroup = { id: string; title: string; icon: 'property' | 'applicant'; rows: { label: string; count: number }[] }
export type Staff = { id: string; name: string; color: string; enabled: boolean }
export type Activity = { id: number; text: string; stamp: string; by: string }

type Relationships = { mainOffice: string; keyContact: string }
type Phones = { mobile: string; home: string; email: string }
export type Row = { id: number; ref: string }

export type Applicant = Row & {
  name: string; type: string; registered: string
  identityCheck: boolean; marketingConsent: boolean; contacts: Phones
  active: string; negotiator: string; status: string; source: string; nextCall: string; archiveIn: number
  requirement: { rentFrom: number; rentTo: number; period: string }
  requirementNotes: string; extraApplicants: string[]
  relationships: Relationships; activity: Activity[]
}
export type Property = Row & {
  registered: string; line1: string; address: string; latLong: string; img: number
  marketType: string; status: string; vendor: string; priceLabel: string
  agency: string; disposal: string; askingPrice: number; commission: number
  attributes: string[]; description: string; notes: string
  relationships: Relationships; activity: Activity[]
}
export type Contact = Row & {
  title: string; first: string; last: string; name: string; registered: string
  identityCheck: boolean; marketingConsent: boolean; contacts: Phones
  address: { flat: string; houseNo: string; address1: string; postcode: string; country: string }
  status: string; source: string; correspondence: boolean; dateOfBirth: string
  relationships: Relationships; access: string
  linkedActivity: { type: string; text: string }[]; activity: Activity[]
}
export type Company = Row & {
  name: string; branch: string; registered: string; companyRegNo: string; vatRegNo: string
  contacts: { telephone: string; email: string; website: string }
  address: { line1: string; line2: string; town: string; postcode: string; country: string }
  status: string; role: string; relationships: Relationships
  people: { id: number; name: string; role: string }[]; activity: Activity[]
}
export type Landlord = Row & { name: string; email: string; phone: string }
export type Tenancy = Row & { property: string; status: string; rent: number; tenant: string; startDate: string; endDate: string; img: number }
export type DiaryEvent = Row & { staffId: string; date: string; start: string; end: string; title: string; type: string }
export type AppItem = Row & { name: string; publisher: string; category: string; installed: boolean; installedOn: string; desc: string; url: string }

export class ApiError extends Error {
  constructor(message: string, public status: number, public fields: Record<string, string> = {}) { super(message) }
}

let onSignedOut = () => {}
export const setSignedOutHandler = (fn: () => void) => { onSignedOut = fn }

async function send<T>(method: string, path: string, body?: unknown): Promise<T> {
  let r: Response
  try {
    r = await fetch('/api' + path, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Could not reach the server. Check your connection and try again.', 0)
  }
  if (r.status === 204) return undefined as T
  const data = await r.json().catch(() => ({}))
  if (!r.ok) {
    if (r.status === 401 && path !== '/login') onSignedOut()
    throw new ApiError(data.error ?? 'Something went wrong.', r.status, data.errors)
  }
  return data
}

export const api = {
  login: (username: string, password: string) => send<{ user: User }>('POST', '/login', { username, password }),
  logout: () => send<void>('POST', '/logout'),
  session: () => send<{ user: User }>('GET', '/session'),
  organiser: () => send<{ groups: OrgGroup[] }>('GET', '/organiser'),
  staff: () => send<{ items: Staff[] }>('GET', '/staff').then((r) => r.items),

  list: <T>(resource: Resource, params: Record<string, string> = {}) =>
    send<{ items: T[] }>('GET', `/${resource}?${new URLSearchParams(params)}`).then((r) => r.items),
  get: <T>(resource: Resource, id: number | string) => send<T>('GET', `/${resource}/${id}`),
  create: <T>(resource: Resource, values: Record<string, unknown>) => send<T>('POST', `/${resource}`, values),
  update: <T>(resource: Resource, id: number, values: Record<string, unknown>) => send<T>('PUT', `/${resource}/${id}`, values),
  remove: (resource: Resource, id: number) => send<void>('DELETE', `/${resource}/${id}`),

  addNote: (resource: Resource, id: number, text: string) => send<void>('POST', `/${resource}/${id}/activity`, { text }),
  removeNote: (resource: Resource, id: number, noteId: number) => send<void>('DELETE', `/${resource}/${id}/activity/${noteId}`),
  linkPerson: (companyId: number, contactId: number, role: string) => send<void>('POST', `/companies/${companyId}/people`, { contactId, role }),
  unlinkPerson: (companyId: number, contactId: number) => send<void>('DELETE', `/companies/${companyId}/people/${contactId}`),
}

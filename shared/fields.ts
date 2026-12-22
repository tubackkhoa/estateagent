// Single definition of every editable record. The API builds its tables and
// validation from this, and the web app builds its forms from it.
export type FieldType =
  | 'text' | 'email' | 'url' | 'number' | 'date' | 'time' | 'textarea' | 'bool' | 'select' | 'list' | 'staff'

export type Field = {
  key: string // dotted keys nest in the JSON, e.g. contacts.mobile
  label: string
  type: FieldType
  options?: string[]
  required?: boolean
  default?: string | number | boolean
  min?: number
  max?: number // largest number, or longest text
}

export type Resource =
  | 'applicants' | 'properties' | 'contacts' | 'companies' | 'landlords' | 'tenancies' | 'events' | 'apps'

const text = (key: string, label: string, more: Partial<Field> = {}): Field => ({ key, label, type: 'text', ...more })
const select = (key: string, label: string, options: string[], more: Partial<Field> = {}): Field =>
  ({ key, label, type: 'select', options, default: options[0], ...more })
const money = (key: string, label: string): Field => ({ key, label, type: 'number', min: 0, max: 1_000_000_000, default: 0 })
const date = (key: string, label: string, more: Partial<Field> = {}): Field => ({ key, label, type: 'date', ...more })
const bool = (key: string, label: string): Field => ({ key, label, type: 'bool', default: false })
const notes = (key: string, label: string): Field => ({ key, label, type: 'textarea', max: 5000 })

const SOURCES = ['', 'Zoopla', 'Rightmove', 'Website', 'Referral', 'Walk-in', 'Other']
const phones = [
  text('contacts.mobile', 'Mobile', { max: 40 }),
  text('contacts.home', 'Home phone', { max: 40 }),
  { key: 'contacts.email', label: 'E-mail', type: 'email' } as Field,
]
const relationships = [
  text('relationships.mainOffice', 'Main office', { default: 'Demo Estates' }),
  text('relationships.keyContact', 'Key contact', { default: 'Demo User' }),
]

export const FIELDS: Record<Resource, Field[]> = {
  applicants: [
    text('name', 'Name', { required: true }),
    select('type', 'Type', ['Individual', 'Company']),
    date('registered', 'Registered', { required: true }),
    ...phones,
    select('status', 'Status', ['General', 'Hot', 'Pending Sale', 'Archived']),
    text('negotiator', 'Negotiator', { default: 'Lettings' }),
    select('source', 'Source', SOURCES),
    date('active', 'Active'),
    date('nextCall', 'Next call'),
    { key: 'archiveIn', label: 'Archive in (weeks)', type: 'number', min: -1000, max: 1000, default: 12 },
    money('requirement.rentFrom', 'Rent from (£)'),
    money('requirement.rentTo', 'Rent to (£)'),
    select('requirement.period', 'Rent period', ['Monthly', 'Weekly', 'Annually']),
    bool('identityCheck', 'Identity check done'),
    bool('marketingConsent', 'Marketing consent'),
    { key: 'extraApplicants', label: 'Extra applicants (one per line)', type: 'list' },
    notes('requirementNotes', 'Requirement notes'),
    ...relationships,
  ],
  properties: [
    text('line1', 'Short name', { required: true }),
    text('address', 'Full address', { required: true, max: 400 }),
    text('latLong', 'Lat/Long', { max: 60 }),
    date('registered', 'Registered', { required: true }),
    select('marketType', 'Market', ['Sales', 'Lettings']),
    select('status', 'Status', [
      'Market Appraisal', 'For Sale - Available', 'For Sale - Available / Tenancy Current', 'To Let - Available',
      'Tenancy Current - Available', 'Under Offer - Unavailable', 'Sold', 'Let', 'Withdrawn',
    ]),
    text('vendor', 'Vendor / landlord'),
    money('askingPrice', 'Asking price / rent (£)'),
    { key: 'commission', label: 'Commission (%)', type: 'number', min: 0, max: 100, default: 1.5 },
    select('agency', 'Agency', ['Sole Agent', 'Joint Sole Agent', 'Multi Agent']),
    select('disposal', 'Disposal', ['Private Treaty', 'Auction', 'Tender']),
    { key: 'img', label: 'Thumbnail (0 = none, 1-6)', type: 'number', min: 0, max: 6, default: 0 },
    { key: 'attributes', label: 'Attributes (one per line)', type: 'list' },
    notes('description', 'Description'),
    notes('notes', 'Notes'),
    ...relationships,
  ],
  contacts: [
    text('title', 'Title', { max: 20 }),
    text('first', 'First name', { required: true }),
    text('last', 'Last name', { required: true }),
    date('registered', 'Registered', { required: true }),
    ...phones,
    text('address.flat', 'Flat or house name'),
    text('address.houseNo', 'House no', { max: 20 }),
    text('address.address1', 'Address 1'),
    text('address.postcode', 'Postcode', { max: 20 }),
    text('address.country', 'Country', { default: 'United Kingdom' }),
    select('status', 'Status', ['Active', 'Inactive']),
    select('source', 'Source', SOURCES),
    date('dateOfBirth', 'Date of birth'),
    select('access', 'Access', ['Access not restricted', 'Access restricted']),
    bool('identityCheck', 'Identity check done'),
    bool('marketingConsent', 'Marketing consent'),
    bool('correspondence', 'Private & confidential'),
    ...relationships,
  ],
  companies: [
    text('name', 'Name', { required: true }),
    text('branch', 'Branch'),
    select('role', 'Type', ['Supplier', 'Landlord', 'Developer', 'Solicitor', 'Software provider', 'Other']),
    select('status', 'Status', ['Active', 'Inactive']),
    date('registered', 'Registered', { required: true }),
    text('companyRegNo', 'Company reg no', { max: 40 }),
    text('vatRegNo', 'VAT reg no', { max: 40 }),
    text('contacts.telephone', 'Telephone', { max: 40 }),
    { key: 'contacts.email', label: 'E-mail', type: 'email' },
    text('contacts.website', 'Website'),
    text('address.line1', 'Address line 1'),
    text('address.line2', 'Address line 2'),
    text('address.town', 'Town'),
    text('address.postcode', 'Postcode', { max: 20 }),
    text('address.country', 'Country', { default: 'United Kingdom' }),
    ...relationships,
  ],
  landlords: [
    text('name', 'Name', { required: true }),
    { key: 'email', label: 'E-mail', type: 'email' },
    text('phone', 'Phone', { max: 40 }),
  ],
  tenancies: [
    text('property', 'Property', { required: true }),
    text('tenant', 'Tenant', { required: true }),
    select('status', 'Status', ['Current', 'Pending', 'Finished']),
    money('rent', 'Rent (£ per month)'),
    date('startDate', 'Start date'),
    date('endDate', 'End date'),
    { key: 'img', label: 'Thumbnail (0 = none, 1-6)', type: 'number', min: 0, max: 6, default: 0 },
  ],
  events: [
    text('title', 'Title', { required: true }),
    select('type', 'Type', ['Viewing', 'Appraisal', 'Call', 'Meeting', 'Other']),
    { key: 'staffId', label: 'Staff member', type: 'staff', required: true },
    date('date', 'Date', { required: true }),
    { key: 'start', label: 'Start', type: 'time', required: true },
    { key: 'end', label: 'End', type: 'time', required: true },
  ],
  apps: [
    text('name', 'Name', { required: true }),
    text('publisher', 'Publisher'),
    text('category', 'Category', { default: 'Tools' }),
    { key: 'desc', label: 'Description', type: 'textarea', max: 1000 },
    { key: 'url', label: 'Web page', type: 'url' },
    bool('installed', 'Installed'),
    date('installedOn', 'Installed on'),
  ],
}

export function getPath(record: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], record)
}

export function emptyValue(f: Field) {
  if (f.default !== undefined) return f.default
  return f.type === 'list' ? [] : f.type === 'number' ? 0 : f.type === 'bool' ? false : ''
}

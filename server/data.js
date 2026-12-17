// Mock data shaped to mirror the Reapit AgencyCloud "Organiser" and "Diary" screens.

export const user = {
  name: 'Demo User',
  office: 'Demo Estates',
}

export const organiserLayout = 'Reapit Let/PM Power Organiser'

// Each group becomes a tile card on the Organiser dashboard.
// icon: 'property' (blue house) | 'applicant' (green person)
export const organiserGroups = [
  {
    id: 'opportunities',
    title: 'Opportunities',
    icon: 'property',
    rows: [
      { label: 'Lettings Market Appraisal', count: 29 },
      { label: 'Lettings MA - Contact 2 Weeks +', count: 29 },
      { label: 'Lettings MA - Contact 4 Weeks +', count: 29 },
      { label: 'Withdrawn Properties', count: 0 },
      { label: 'Withdrawn - Contact 2 Weeks +', count: 0 },
    ],
  },
  {
    id: 'landlord',
    title: 'Landlord Management',
    icon: 'property',
    rows: [
      { label: 'Available Properties', count: 2 },
      { label: 'Available Properties - Contact 1 Weeks +', count: 2 },
      { label: 'Available Properties - No Tenancy Activity', count: 2 },
      { label: 'Available Properties - No Price Reduction', count: 2 },
      { label: 'Available Properties - No Viewing', count: 2 },
    ],
  },
  {
    id: 'applicant',
    title: 'Applicant Managment',
    icon: 'applicant',
    rows: [
      { label: 'Active Applicants', count: 3 },
      { label: 'Hot Applicants', count: 0 },
      { label: 'Applicants - Pending Sale', count: 0 },
      { label: 'Applicant - Pending Sale - Contact 4 Weeks +', count: 0 },
      { label: 'Hot Applicant - No Tenancy Activity', count: 0 },
    ],
  },
  {
    id: 'accuracy',
    title: 'Data Accuracy',
    icon: 'applicant',
    rows: [
      { label: 'Applicant - No Price Range', count: 1 },
      { label: 'Applicant - No Email Address', count: 0 },
      { label: 'Applicant - No Phone Number', count: 0 },
      { label: 'Applicant - No Default Renting Position', count: 3 },
      { label: 'Applicant - No Last Call', count: 3 },
    ],
  },
]

// Vertical tabs down the right edge of the Organiser.
export const organiserSideTabs = [
  'Pipeline Management',
  'Compliance',
  'Follow Ups',
  'Property Management',
]

// Diary staff, each with a colour used for the legend dot and their events.
export const diaryStaff = [
  { id: 'agent1', name: 'Demo Agent One', color: '#2aa79b', enabled: false },
  { id: 'agent2', name: 'Demo Agent Two', color: '#2f6f5e', enabled: false },
  { id: 'user', name: 'Demo User', color: '#f2808a', enabled: true },
  { id: 'manager', name: 'Demo Manager', color: '#c7d94a', enabled: false },
  { id: 'agent3', name: 'Demo Agent Three', color: '#b7b02e', enabled: false },
]

// A couple of sample diary appointments (staffId maps to diaryStaff.id).
export const diaryEvents = [
  { id: 'e1', staffId: 'user', day: 1, start: '10:00', end: '11:00', title: 'Viewing — 12 Sample Suites', type: 'Viewing' },
  { id: 'e2', staffId: 'user', day: 3, start: '14:00', end: '15:30', title: 'Market Appraisal — Ben Sample', type: 'Appraisal' },
  { id: 'e3', staffId: 'agent1', day: 2, start: '09:00', end: '09:30', title: 'Call back — Adam Sample', type: 'Call' },
]

export const applicants = [
  {
    id: 'a1',
    ref: 'DEM250003',
    name: 'Adam Sample',
    type: 'Individual',
    registered: '10/03/2025',
    identityCheck: false,
    marketingConsent: false,
    contacts: { mobile: '', home: '+447700900001', email: 'adam.sample@example.com' },
    active: '',
    negotiator: 'Lettings',
    status: 'General',
    source: 'Zoopla',
    nextCall: '17/03/2025',
    archiveIn: -80,
    requirement: { rentFrom: 1400, rentTo: 1500, period: 'Monthly' },
    requirementNotes: '',
    extraApplicants: [],
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    activity: [
      { date: '13/03/2025', time: '6:15 pm', text: 'Viewing: Flat 8 Sample House, 7 Sample Street, London, ZZ1 7AA', stamp: '10/03/2025', by: 'Demo Manager' },
      { date: '13/03/2025', time: '6:15 pm', text: 'Viewing: Flat 8 Sample House, 7 Sample Street, London, ZZ1 7AA', stamp: '10/03/2025', by: 'Demo Manager' },
      { date: '10/03/2025', time: '', text: 'Demo Manager - Lettings Applicant Registered: Adam Sample', stamp: '10/03/2025', by: 'Demo Manager' },
    ],
  },
  {
    id: 'a2',
    ref: 'DEM250004',
    name: 'Ben Sample',
    type: 'Individual',
    registered: '11/03/2025',
    identityCheck: false,
    marketingConsent: true,
    contacts: { mobile: '+447700900002', home: '', email: 'ben.sample@example.com' },
    active: '',
    negotiator: 'Lettings',
    status: 'General',
    source: 'Rightmove',
    nextCall: '18/03/2025',
    archiveIn: -79,
    requirement: { rentFrom: 1400, rentTo: 1500, period: 'Monthly' },
    requirementNotes: 'Looking for a 2 bed flat, close to transport links.',
    extraApplicants: [],
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    activity: [
      { date: '11/03/2025', time: '2:40 pm', text: 'Demo User - Lettings Applicant Registered: Ben Sample', stamp: '11/03/2025', by: 'Demo User' },
    ],
  },
]

export const properties = [
  {
    id: 'p1', ref: 'DEM250085', registered: '18/09/2025',
    line1: 'Flat 1 Example Tower', address: 'Flat 1 Example Tower, 1 Sample Road, London, ZZ1 1AA',
    latLong: '51.500000, -0.100000', hasImage: true, img: 1,
    marketType: 'Sales', status: 'For Sale - Available / Tenancy Current', statusShort: 'For Sale - Available / Tenancy Current',
    vendor: 'Ms. Laura Sample', price: 0, priceLabel: '',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 475000, commission: 1.5,
    attributes: ['1 Total Bedroom', '1 Bathroom', '52 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Price per sq m: £9,134'],
    description: 'A modern one bedroom apartment on an upper floor of Example Tower with far-reaching city views, open-plan living space and a 24-hour concierge.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    activity: [
      { text: 'Demo User - Flat 1 Example Tower: listed For Sale', stamp: '18/09/2025', by: 'Demo User' },
    ],
  },
  {
    id: 'p2', ref: 'DEM250099', registered: '23/09/2025',
    line1: 'Flat 2, 2 Sample Quay', address: 'Flat 2, 2 Sample Quay, Example Place, London, ZZ1 2AA',
    latLong: '51.500000, -0.100000', hasImage: true, img: 2,
    marketType: 'Sales', status: 'For Sale - Available', statusShort: 'For Sale - Available - £500,000',
    vendor: 'Mr. David Sample', price: 500000, priceLabel: '£500,000',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 500000, commission: 1.5,
    attributes: ['2 Total Bedrooms', '2 Bathrooms', '91 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Price per sq m: £5,495'],
    description:
      'A spacious two bedroom, two bathroom apartment with parking and open views.\nThe apartment comprises a reception room, fitted kitchen, two double bedrooms and two bathrooms.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    activity: [
      { text: 'Demo User - Flat 2, 2 Sample Quay, ZZ1 2AA: sale commission changed from 2.00% to 1.50%', stamp: '30/08/2026', by: 'Demo User' },
      { text: 'Demo User - Flat 2, 2 Sample Quay, ZZ1 2AA: price changed from £525,000 to £510,000', stamp: '04/02/2026', by: 'Demo User' },
      { text: 'Demo User - Flat 2, 2 Sample Quay, ZZ1 2AA: price changed from £510,000 to £500,000', stamp: '04/02/2026', by: 'Demo User' },
      { text: 'Demo User - Flat 2, 2 Sample Quay, ZZ1 2AA: registered For Sale', stamp: '23/09/2025', by: 'Demo User' },
    ],
  },
  {
    id: 'p3', ref: 'DEM250102', registered: '25/09/2025',
    line1: 'Flat 3 Example Point', address: 'Flat 3 Example Point, 3 Sample Way, London, ZZ1 3AA',
    latLong: '51.500000, -0.100000', hasImage: true, img: 3,
    marketType: 'Sales', status: 'For Sale - Available', statusShort: 'For Sale - Available - £680,000',
    vendor: 'Mr Mark Sample', price: 680000, priceLabel: '£680,000',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 680000, commission: 1.75,
    attributes: ['2 Total Bedrooms', '2 Bathrooms', '98 Square Metres', 'Flat/Apartment', 'Town/City', 'Excellent decoration', 'Leasehold', 'Price per sq m: £6,939'],
    description: 'A bright two bedroom apartment in a riverside development with a private balcony, floor-to-ceiling windows and residents’ gym and pool.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    activity: [{ text: 'Demo User - Flat 3 Example Point: registered For Sale', stamp: '25/09/2025', by: 'Demo User' }],
  },
  {
    id: 'p4', ref: 'DEM250111', registered: '29/09/2025',
    line1: 'Flat, 4 Sample Close, ZZ1 4AA', address: 'Flat, 4 Sample Close, London, ZZ1 4AA',
    latLong: '51.500000, -0.100000', hasImage: true, img: 4,
    marketType: 'Lettings', status: 'Tenancy Current - Available', statusShort: 'Tenancy Current - Available - £3,160 pe',
    vendor: 'Ms. Nina Sample', price: 3160, priceLabel: '£3,160 per month',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 3160, commission: 10,
    attributes: ['2 Total Bedrooms', '1 Bathroom', '74 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Furnished'],
    description: 'A well presented two bedroom apartment close to the station, offered furnished with a modern kitchen and good storage throughout.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    activity: [{ text: 'Demo Manager - Flat, 4 Sample Close: tenancy started', stamp: '29/09/2025', by: 'Demo Manager' }],
  },
  {
    id: 'p5', ref: 'DEM250120', registered: '02/10/2025',
    line1: 'Flat 5, 5 Sample Quay, London', address: 'Flat 5, 5 Sample Quay, London, ZZ1 5AA',
    latLong: '51.500000, -0.100000', hasImage: true, img: 5,
    marketType: 'Lettings', status: 'Market Appraisal', statusShort: 'Market Appraisal - £1,900 per month',
    vendor: 'Ms Emma Sample', price: 1900, priceLabel: '£1,900 per month',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 1900, commission: 10,
    attributes: ['1 Total Bedroom', '1 Bathroom', '48 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Furnished'],
    description: 'A one bedroom apartment appraised for lettings, bright living space with a fitted kitchen and a short walk to local transport.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    activity: [{ text: 'Demo User - Flat 5, 5 Sample Quay: market appraisal booked', stamp: '02/10/2025', by: 'Demo User' }],
  },
  {
    id: 'p6', ref: 'DEM250126', registered: '05/10/2025',
    line1: 'Flat 6 Example House', address: 'Flat 6 Example House, 6 Sample Road, London, ZZ1 6AA',
    latLong: '51.500000, -0.100000', hasImage: false, img: 0,
    marketType: 'Lettings', status: 'Under Offer - Unavailable', statusShort: 'Under Offer - Unavailable - £1,300 per',
    vendor: 'Mr. Oscar Sample', price: 1300, priceLabel: '£1,300 per month',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 1300, commission: 10,
    attributes: ['1 Total Bedroom', '1 Bathroom', '45 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Unfurnished'],
    description: 'A one bedroom apartment currently under offer, with an open-plan reception and modern bathroom.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    activity: [{ text: 'Demo Manager - Flat 6 Example House: offer accepted', stamp: '05/10/2025', by: 'Demo Manager' }],
  },
  {
    id: 'p7', ref: 'DEM250130', registered: '07/10/2025',
    line1: 'Flat 7 Sample House', address: 'Flat 7 Sample House, 7 Sample Street, London, ZZ1 7AA',
    latLong: '51.500000, -0.100000', hasImage: false, img: 0,
    marketType: 'Lettings', status: 'Under Offer - Unavailable', statusShort: 'Under Offer - Unavailable - £1,300 per',
    vendor: 'Ms. Paula Sample', price: 1300, priceLabel: '£1,300 per month',
    agency: 'Sole Agent', disposal: 'Private Treaty',
    askingPrice: 1300, commission: 10,
    attributes: ['1 Total Bedroom', '1 Bathroom', '46 Square Metres', 'Flat/Apartment', 'Town/City', 'Good decoration', 'Leasehold', 'Unfurnished'],
    description: 'A one bedroom apartment in Sample House, under offer, within easy reach of the station and local amenities.',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    activity: [{ text: 'Demo User - Flat 7 Sample House: offer accepted', stamp: '07/10/2025', by: 'Demo User' }],
  },
]

export const lettingsLandlords = [
  { id: 'l1', name: 'Ms Emma Sample', email: 'emma.sample@example.com' },
  { id: 'l2', name: 'Mr Frank Sample', email: 'frank.sample@example.com' },
  { id: 'l3', name: 'Mr George Sample', email: 'george.sample@example.com' },
  { id: 'l4', name: 'Ms Hannah Sample', email: 'hannah.sample@example.com' },
]

export const lettingsTenancies = [
  { id: 't1', property: 'Flat 3 Example Point, 3 Sample Way', status: 'Finished', rent: '£2,500 p/m', tenant: 'Ian Sample', img: 3 },
  { id: 't2', property: 'Flat 9 Example Wharf, 9 Sample Lane', status: 'Current', rent: '£2,400 p/m', tenant: 'Jack Sample', img: 2 },
  { id: 't3', property: 'Flat 10 Example Court, 10 Sample Row', status: 'Current', rent: '£1,600 p/m', tenant: 'Kate Sample', img: 5 },
]

// The Lettings hub menu (icons map to names in the UI).
export const lettingsMenu = [
  { id: 'landlords', label: 'Recent Landlords', icon: 'clock', expandable: true },
  { id: 'tenancies', label: 'Recent Tenancies', icon: 'clock', expandable: true },
  { id: 'works', label: 'Outstanding Works Orders', icon: 'clipboard', expandable: false },
  { id: 'invoices', label: 'Supplier Invoices', icon: 'invoice', expandable: true },
  { id: 'reconciliation', label: 'Client Account Reconciliation', icon: 'balance', expandable: false },
  { id: 'accounts', label: 'Daily Accounts Processes', icon: 'bank', expandable: true },
  { id: 'arrears', label: 'Chase Arrears', icon: 'arrears', expandable: false },
  { id: 'credit', label: 'Raise Credit Note', icon: 'undo', expandable: true },
  { id: 'deposit', label: 'Branch Receipts Deposit Form', icon: 'receipt', expandable: false },
  { id: 'tax', label: 'Landlord Tax', icon: 'percent', expandable: true },
  { id: 'reports', label: 'Landlord Reports', icon: 'chart', expandable: true },
  { id: 'analysis', label: 'Reporting and Analysis', icon: 'analysis', expandable: true },
]

export const contacts = [
  {
    id: 'c1',
    ref: 'DEM25000042',
    title: 'Ms', first: 'Clara', last: 'Sample',
    name: 'Ms Clara Sample',
    registered: '06/03/2025',
    identityCheck: false,
    marketingConsent: false,
    contacts: { mobile: '07700900003', home: '', email: 'clara.sample@example.com' },
    address: { flat: '', houseNo: '', address1: '', postcode: '', country: 'United Kingdom' },
    status: 'Active',
    source: '',
    bankDetails: '',
    correspondence: false,
    dateOfBirth: '',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    access: 'Access not restricted',
    linkedActivity: [
      { type: 'tenancy', text: 'Tenancy: Current at Flat 8 Sample House, 7 Sample Street, London, ZZ1 7AA' },
      { type: 'idchecks', text: 'ID Checks (0)' },
    ],
    activity: [
      { text: 'Demo User - Marketing consent set to not asked', stamp: '06/03/2025', by: 'Demo User' },
      { text: 'Demo User - Contact registered: Ms Clara Sample', stamp: '06/03/2025', by: 'Demo User' },
    ],
  },
  {
    id: 'c2',
    ref: 'DEM25000043',
    title: 'Mr', first: 'David', last: 'Sample',
    name: 'Mr David Sample',
    registered: '23/09/2025',
    identityCheck: true,
    marketingConsent: true,
    contacts: { mobile: '+447700900004', home: '', email: 'david.sample@example.com' },
    address: { flat: '', houseNo: '2', address1: 'Sample Quay', postcode: 'ZZ1 2AA', country: 'United Kingdom' },
    status: 'Active',
    source: 'Zoopla',
    bankDetails: '',
    correspondence: false,
    dateOfBirth: '',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    access: 'Access not restricted',
    linkedActivity: [
      { type: 'vendor', text: 'Vendor: Flat 2, 2 Sample Quay, Example Place, London, ZZ1 2AA' },
      { type: 'idchecks', text: 'ID Checks (1)' },
    ],
    activity: [
      { text: 'Demo Manager - Contact registered: Mr David Sample', stamp: '23/09/2025', by: 'Demo Manager' },
    ],
  },
]

export const contactsRecent = contacts.map((c) => ({
  id: c.id,
  name: c.name,
  phone: c.contacts.mobile || c.contacts.home,
  email: c.contacts.email,
}))

// NOTE: the live account had no company records ("Recent Companies (0)"),
// so this record layout is modelled on Reapit's organisation/contact pattern,
// seeded with sample data so the module is usable.
export const companies = [
  {
    id: 'co1',
    ref: 'DEM25C00001',
    name: 'Example Holdings Ltd',
    branch: 'Head Office',
    registered: '12/03/2025',
    companyRegNo: '00000001',
    vatRegNo: 'GB 123 4567 89',
    contacts: { telephone: '+44 20 7946 0001', email: 'info@holdings.example.com', website: 'www.holdings.example.com' },
    address: { line1: '2 Sample Quay', line2: 'Example Place', town: 'London', postcode: 'ZZ1 2AA', country: 'United Kingdom' },
    status: 'Active',
    role: 'Landlord',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo Manager' },
    people: [
      { id: 'c2', name: 'Mr David Sample', role: 'Director' },
    ],
    activity: [
      { text: 'Demo Manager - Company registered: Example Holdings Ltd', stamp: '12/03/2025', by: 'Demo Manager' },
    ],
  },
  {
    id: 'co2',
    ref: 'DEM25C00002',
    name: 'Sample Property Management',
    branch: '',
    registered: '18/09/2025',
    companyRegNo: '00000002',
    vatRegNo: 'GB 987 6543 21',
    contacts: { telephone: '+44 20 7946 0002', email: 'accounts@property.example.com', website: 'www.property.example.com' },
    address: { line1: '1 Sample Road', line2: '', town: 'London', postcode: 'ZZ1 1AA', country: 'United Kingdom' },
    status: 'Active',
    role: 'Supplier',
    relationships: { mainOffice: 'Demo Estates', keyContact: 'Demo User' },
    people: [
      { id: 'c1', name: 'Ms Clara Sample', role: 'Property Manager' },
    ],
    activity: [
      { text: 'Demo User - Company registered: Sample Property Management', stamp: '18/09/2025', by: 'Demo User' },
    ],
  },
]

export const companiesRecent = companies.map((c) => ({
  id: c.id,
  name: c.name,
  role: c.role,
  telephone: c.contacts.telephone,
  town: c.address.town,
}))

// Apps marketplace. "logo" is {bg, fg, glyph} for a rendered tile (no real images).
// NOTE: Property Hive is the real installed app seen in the account; the rest of the
// marketplace grid is modelled on typical Reapit AppMarket listings.
export const apps = [
  { id: 'property-hive', name: 'Property Hive', publisher: 'Property Hive', category: 'Website', installed: true, installedOn: '22/05/2025', desc: 'Sync properties to your WordPress website in real time.', logo: { bg: '#1c1c1c', fg: '#f6c90e', glyph: 'hex' } },
  { id: 'reapit-web', name: 'Reapit Web', publisher: 'Reapit', category: 'Website', installed: false, desc: 'A fast, responsive estate agency website powered by your data.', logo: { bg: '#0a5c7a', fg: '#ffffff', glyph: 'globe' } },
  { id: 'payprop', name: 'PayProp', publisher: 'PayProp', category: 'Payments', installed: false, desc: 'Automated rental payment processing and reconciliation.', logo: { bg: '#00a3a1', fg: '#ffffff', glyph: 'pay' } },
  { id: 'vouch', name: 'Vouch', publisher: 'Vouch', category: 'Referencing', installed: false, desc: 'Tenant referencing and right-to-rent checks.', logo: { bg: '#6a4ea3', fg: '#ffffff', glyph: 'check' } },
  { id: 'goodlord', name: 'Goodlord', publisher: 'Goodlord', category: 'Lettings', installed: false, desc: 'Streamline the lettings journey from offer to move-in.', logo: { bg: '#2f3a8f', fg: '#ffffff', glyph: 'key' } },
  { id: 'zoopla', name: 'Zoopla', publisher: 'Zoopla Ltd', category: 'Portals', installed: true, installedOn: '10/02/2025', desc: 'Publish listings to the Zoopla property portal.', logo: { bg: '#8246af', fg: '#ffffff', glyph: 'home' } },
  { id: 'rightmove', name: 'Rightmove', publisher: 'Rightmove plc', category: 'Portals', installed: false, desc: 'Send your properties to the UK’s largest portal.', logo: { bg: '#00ae9e', fg: '#143d59', glyph: 'home' } },
  { id: 'inventory-base', name: 'InventoryBase', publisher: 'InventoryBase', category: 'Inventory', installed: false, desc: 'Property inventories, inspections and reports.', logo: { bg: '#e05b2b', fg: '#ffffff', glyph: 'clip' } },
]

export const appsMenu = [
  { id: 'browse', label: 'Browse Apps', icon: 'cloud' },
  { id: 'my', label: 'My Apps', icon: 'clouddown' },
  { id: 'recent', label: 'Recent Apps', icon: 'clock', expandable: true },
]

// The Reports hub menu. divider:true draws a separator line after the item.
export const reportsMenu = [
  { id: 'general', label: 'General Reports', icon: 'line', expandable: false },
  { id: 'power', label: 'Power Reports', icon: 'bars', expandable: false, divider: true },
  { id: 'sales-daily', label: 'Sales Daily Report', icon: 'calendar', expandable: false },
  { id: 'lettings-daily', label: 'Lettings Daily Report', icon: 'calendar', expandable: false },
  { id: 'lettings-pipeline', label: 'Lettings Pipeline Report', icon: 'calendar', expandable: false },
  { id: 'mi', label: 'MI Analysis', icon: 'analysis', expandable: true },
  { id: 'recontact', label: 'ReContact', icon: 'idcard', expandable: false },
  { id: 'prospector', label: 'Prospector', icon: 'prospector', expandable: false },
  { id: 'custom', label: 'Custom Reports', icon: 'tools', expandable: true },
  { id: 'recent', label: 'Recent Power Reports (0)', icon: 'clock', expandable: true, empty: true },
]

export const propertiesRecent = properties.map((p) => ({
  id: p.id,
  line1: p.line1,
  statusShort: p.statusShort,
  vendor: p.vendor,
  hasImage: p.hasImage,
  img: p.img,
}))

// Short form used by the search flyout / quick list.
export const applicantsRecent = applicants.map((a) => ({
  id: a.id,
  name: a.name,
  priceFrom: a.requirement.rentFrom,
  priceTo: a.requirement.rentTo,
  phone: a.contacts.mobile || a.contacts.home,
  email: a.contacts.email,
}))

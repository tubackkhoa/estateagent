// Live counts for the Organiser dashboard tiles.
const older = (days) => `registered <= date('now', '-${days} days')`
const appraisal = `marketType = 'Lettings' AND status = 'Market Appraisal'`
const withdrawn = `status = 'Withdrawn'`
const available = `marketType = 'Lettings' AND status IN ('To Let - Available', 'Tenancy Current - Available')`
const active = `status <> 'Archived'`
const noLog = (like) => `NOT EXISTS (SELECT 1 FROM activity a WHERE a.resource = 'properties' AND a.recordId = properties.id AND a.text LIKE '${like}')`

const GROUPS = [
  ['opportunities', 'Opportunities', 'properties', [
    ['Lettings Market Appraisal', appraisal],
    ['Lettings MA - Contact 2 Weeks +', `${appraisal} AND ${older(14)}`],
    ['Lettings MA - Contact 4 Weeks +', `${appraisal} AND ${older(28)}`],
    ['Withdrawn Properties', withdrawn],
    ['Withdrawn - Contact 2 Weeks +', `${withdrawn} AND ${older(14)}`],
  ]],
  ['landlord', 'Landlord Management', 'properties', [
    ['Available Properties', available],
    ['Available Properties - Contact 1 Week +', `${available} AND ${older(7)}`],
    ['Available Properties - No Tenancy Activity', `${available} AND ${noLog('%tenancy%')}`],
    ['Available Properties - No Price Change', `${available} AND ${noLog('%price changed%')}`],
    ['Available Properties - No Viewing', `${available} AND ${noLog('%viewing%')}`],
  ]],
  ['applicant', 'Applicant Management', 'applicants', [
    ['Active Applicants', active],
    ['Hot Applicants', `status = 'Hot'`],
    ['Applicants - Pending Sale', `status = 'Pending Sale'`],
    ['Applicants - Pending Sale - Contact 4 Weeks +', `status = 'Pending Sale' AND ${older(28)}`],
    ['Applicants - Next Call Overdue', `${active} AND nextCall <> '' AND nextCall < date('now')`],
  ]],
  ['accuracy', 'Data Accuracy', 'applicants', [
    ['Applicant - No Price Range', `${active} AND requirement_rentTo = 0`],
    ['Applicant - No Email Address', `${active} AND contacts_email = ''`],
    ['Applicant - No Phone Number', `${active} AND contacts_mobile = '' AND contacts_home = ''`],
    ['Applicant - No Identity Check', `${active} AND identityCheck = 0`],
    ['Applicant - No Next Call', `${active} AND nextCall = ''`],
  ]],
]

export const organiser = (db) => GROUPS.map(([id, title, table, rows]) => ({
  id, title, icon: table === 'properties' ? 'property' : 'applicant',
  rows: rows.map(([label, where]) => ({ label, count: db.prepare(`SELECT count(*) n FROM ${table} WHERE ${where}`).get().n })),
}))

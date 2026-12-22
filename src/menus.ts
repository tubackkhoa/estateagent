export type MenuItem = { id: string; label: string; icon: string; expandable?: boolean; divider?: boolean }

export const lettingsMenu: MenuItem[] = [
  { id: 'landlords', label: 'Recent Landlords', icon: 'clock', expandable: true },
  { id: 'tenancies', label: 'Recent Tenancies', icon: 'clock', expandable: true },
  { id: 'works', label: 'Outstanding Works Orders', icon: 'clipboard' },
  { id: 'invoices', label: 'Supplier Invoices', icon: 'invoice', expandable: true },
  { id: 'reconciliation', label: 'Client Account Reconciliation', icon: 'balance' },
  { id: 'accounts', label: 'Daily Accounts Processes', icon: 'bank', expandable: true },
  { id: 'arrears', label: 'Chase Arrears', icon: 'arrears' },
  { id: 'credit', label: 'Raise Credit Note', icon: 'undo', expandable: true },
  { id: 'deposit', label: 'Branch Receipts Deposit Form', icon: 'receipt' },
  { id: 'tax', label: 'Landlord Tax', icon: 'percent', expandable: true },
  { id: 'reports', label: 'Landlord Reports', icon: 'chart', expandable: true },
  { id: 'analysis', label: 'Reporting and Analysis', icon: 'analysis', expandable: true },
]

export const reportsMenu: MenuItem[] = [
  { id: 'general', label: 'General Reports', icon: 'line' },
  { id: 'power', label: 'Power Reports', icon: 'bars', divider: true },
  { id: 'sales-daily', label: 'Sales Daily Report', icon: 'calendar' },
  { id: 'lettings-daily', label: 'Lettings Daily Report', icon: 'calendar' },
  { id: 'lettings-pipeline', label: 'Lettings Pipeline Report', icon: 'calendar' },
  { id: 'mi', label: 'MI Analysis', icon: 'analysis', expandable: true },
  { id: 'recontact', label: 'ReContact', icon: 'idcard' },
  { id: 'prospector', label: 'Prospector', icon: 'prospector' },
  { id: 'custom', label: 'Custom Reports', icon: 'tools', expandable: true },
  { id: 'recent', label: 'Recent Power Reports', icon: 'clock', expandable: true },
]

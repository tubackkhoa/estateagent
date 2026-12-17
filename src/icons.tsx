// Minimal inline icon set approximating the Reapit glyphs.
type P = { size?: number; className?: string }
const s = (n = 20) => ({ width: n, height: n, viewBox: '0 0 24 24', fill: 'currentColor' })

export const IcSearch = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
export const IcDoc = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" />
  </svg>
)
export const IcMail = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />
  </svg>
)
export const IcUser = ({ size = 40 }: P) => (
  <svg {...s(size)} fill="currentColor"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.5-4-6-9-6Z" /></svg>
)

export const IcOrganiser = ({ size = 22 }: P) => (
  <svg {...s(size)}>
    {[4, 10, 16].map((y) => [4, 10, 16].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" rx="1" />))}
  </svg>
)
export const IcDiary = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="16" y1="2" x2="16" y2="6" />
  </svg>
)
export const IcApplicant = ({ size = 22 }: P) => (
  <svg {...s(size)}><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4 0-7 2-7 5v1h14v-1c0-3-3-5-7-5Z" /></svg>
)
export const IcProperty = ({ size = 22 }: P) => (
  <svg {...s(size)}><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3L12 3Z" /></svg>
)
export const IcLettings = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="8" cy="15" r="5" /><path d="m12 11 8-8" /><path d="m17 6 3 3" /><path d="m14 9 2 2" />
  </svg>
)
export const IcContact = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="2.5" /><path d="M8 17c0-2 1.8-3 4-3s4 1 4 3" />
  </svg>
)
export const IcCompany = ({ size = 22 }: P) => (
  <svg {...s(size)}><path d="M4 21V9l8-5 8 5v12h-5v-6h-6v6H4Z" /></svg>
)
export const IcReports = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18" /><path d="m7 14 3-4 3 3 5-7" />
  </svg>
)
export const IcApps = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 10a4 4 0 0 0-.7-7.9A6 6 0 0 0 5.5 9 4 4 0 0 0 6 17h12a3.5 3.5 0 0 0 0-7Z" />
  </svg>
)
export const IcGear = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.5-2.4 1a7 7 0 0 0-1.7-1L16.5 3h-4l-.3 2a7 7 0 0 0-1.7 1l-2.4-1-2 3.5L5.1 11a7 7 0 0 0 0 2l-2 1.5 2 3.5 2.4-1a7 7 0 0 0 1.7 1l.3 2h4l.3-2a7 7 0 0 0 1.7-1l2.4 1 2-3.5-2-1.5c.1-.3.1-.7.1-1Z" />
  </svg>
)
export const IcHelp = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 0 1 4 2c0 1.5-2 2-2 3" /><line x1="12" y1="17" x2="12" y2="17.1" />
  </svg>
)
export const IcExit = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><path d="M10 17l5-5-5-5" /><line x1="15" y1="12" x2="3" y2="12" />
  </svg>
)
export const IcChevronDown = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6" /></svg>
)
export const IcRefresh = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8" /><path d="M21 3v5h-5" /></svg>
)
export const IcPrint = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V3h12v6" /><rect x="6" y="13" width="12" height="8" /><path d="M6 17H3v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5h-3" /></svg>
)
export const IcPhone = ({ size = 15 }: P) => (
  <svg {...s(size)} fill="currentColor"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1L6.6 10.8Z" /></svg>
)
export const IcArrowLeft = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
)
export const IcArrowRight = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
)
export const IcMatch = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><line x1="12" y1="1" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="1" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="23" y2="12" />
  </svg>
)
export const IcJournal = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><line x1="9" y1="7" x2="15" y2="7" /><line x1="9" y1="11" x2="15" y2="11" />
  </svg>
)
export const IcTenancy = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /><line x1="6" y1="15" x2="10" y2="15" />
  </svg>
)
export const IcLetters = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 8h18" /><path d="M7 13h10" /><path d="M7 16h6" />
  </svg>
)
export const IcSave = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 3h11l3 3v15H5z" /><path d="M8 3v5h7V3" /><rect x="8" y="13" width="8" height="5" />
  </svg>
)
export const IcPencil = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
  </svg>
)
export const IcPlusCircle = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)
export const IcFilter = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 4h18l-7 8v6l-4 2v-8L3 4Z" /></svg>
)
export const IcCalendar = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="16" y1="2" x2="16" y2="6" />
  </svg>
)
export const IcQuestion = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="9" /><path d="M9.6 9.3a2.4 2.4 0 0 1 3.9 1.9c0 1.4-1.9 1.8-1.9 2.9" /><line x1="11.6" y1="16.5" x2="11.6" y2="16.6" />
  </svg>
)
export const IcDots = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="currentColor"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>
)
export const IcCheckCircle = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.3 2.3 4.7-4.7" /></svg>
)
export const IcList = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><circle cx="3.5" cy="6" r="1.2" fill="currentColor" /><circle cx="3.5" cy="12" r="1.2" fill="currentColor" /><circle cx="3.5" cy="18" r="1.2" fill="currentColor" />
  </svg>
)
export const IcClose = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" /></svg>
)
export const IcOffers = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><line x1="6" y1="12" x2="6" y2="12.1" /><line x1="18" y1="12" x2="18" y2="12.1" />
  </svg>
)
export const IcPin = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" />
  </svg>
)
export const IcPicture = ({ size = 34 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="m4 18 5-5 4 4 3-3 4 4" />
  </svg>
)
export const IcCloud = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 10a4 4 0 0 0-.7-7.9A6 6 0 0 0 5.5 9 4 4 0 0 0 6 17h12a3.5 3.5 0 0 0 0-7Z" />
  </svg>
)
export const IcClock = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
export const IcClipboard = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="4" width="14" height="17" rx="2" /><rect x="9" y="2.5" width="6" height="4" rx="1" /><line x1="8" y1="11" x2="16" y2="11" /><line x1="8" y1="15" x2="14" y2="15" />
  </svg>
)
export const IcInvoice = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="9" y1="12" x2="15" y2="12" />
  </svg>
)
export const IcBalance = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="3" x2="12" y2="21" /><path d="M5 7h14" /><path d="M5 7 2.5 13h5L5 7Z" /><path d="M19 7l-2.5 6h5L19 7Z" />
  </svg>
)
export const IcBank = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9 12 4l9 5" /><line x1="4" y1="10" x2="4" y2="19" /><line x1="9" y1="10" x2="9" y2="19" /><line x1="15" y1="10" x2="15" y2="19" /><line x1="20" y1="10" x2="20" y2="19" /><line x1="3" y1="20" x2="21" y2="20" />
  </svg>
)
export const IcArrears = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" /><path d="M14.5 9a3 3 0 0 0-5 1.8c0 2.6 5 1.4 5 4a3 3 0 0 1-5 1.8" /><line x1="12" y1="6.5" x2="12" y2="8" /><line x1="12" y1="16" x2="12" y2="17.5" />
  </svg>
)
export const IcUndo = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 14 4 9l5-5" /><path d="M4 9h11a5 5 0 0 1 0 10h-3" /></svg>
)
export const IcReceipt = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21 7.3 19.5 5 21V3Z" /><line x1="8" y1="8" x2="16" y2="8" /><line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)
export const IcPercent = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="5" x2="5" y2="19" /><circle cx="7.5" cy="7.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></svg>
)
export const IcAnalysis = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18" /><rect x="7" y="12" width="3" height="6" /><rect x="12" y="8" width="3" height="10" /><rect x="17" y="5" width="3" height="13" />
  </svg>
)
export const IcMerge = ({ size = 18 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M7 4H3v4" /><path d="M3 4l7 7v9" /><path d="M17 20h4v-4" /><path d="M21 20l-7-7V4" />
  </svg>
)
export const IcLock = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)
export const IcBox = ({ size = 16 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 8 12 3 3 8l9 5 9-5Z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" />
  </svg>
)
export const IcBriefcase = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 12h18" />
  </svg>
)
export const IcGlobe = ({ size = 14 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
  </svg>
)
export const IcLineChart = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18" /><path d="m7 14 3-4 3 3 5-7" />
  </svg>
)
export const IcIdCard = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8" cy="11" r="2" /><path d="M5 16c0-1.7 1.3-2.5 3-2.5s3 .8 3 2.5" /><line x1="14" y1="10" x2="18" y2="10" /><line x1="14" y1="14" x2="18" y2="14" />
  </svg>
)
export const IcProspector = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="10" cy="9" r="4" /><path d="M4 20c0-3 2.7-4.5 6-4.5 1 0 2 .15 2.8.45" /><circle cx="17" cy="17" r="3" /><line x1="19.2" y1="19.2" x2="22" y2="22" />
  </svg>
)
export const IcTools = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14.7 6.3a4 4 0 0 0-5.2 5l-6 6 2.2 2.2 6-6a4 4 0 0 0 5-5.2l-2.3 2.3-2-2 2.3-2.3Z" /><path d="m14 14 4.5 4.5" />
  </svg>
)
export const IcCloudDown = ({ size = 20 }: P) => (
  <svg {...s(size)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 10a4 4 0 0 0-.7-7.9A6 6 0 0 0 5.5 9 4 4 0 0 0 6 17h3" /><path d="M12 12v8" /><path d="m9 17 3 3 3-3" />
  </svg>
)
export const IcHexagon = ({ size = 22 }: P) => (
  <svg {...s(size)} fill="currentColor"><path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" /></svg>
)

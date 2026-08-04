// Central content store. Copy is FINAL and used verbatim — do not rewrite.

// The other two properties. Kept here so a domain change is one edit.
export const PORTAL_URL = 'https://app.roadsidemc.com'
export const PORTAL_SIGN_IN = `${PORTAL_URL}/login`
export const PORTAL_ACCEPT_INVITE = `${PORTAL_URL}/accept-invite`
export const CONSUMER_APP_URL = 'https://roadsideapp.up.railway.app'

export const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Coverage', href: '/#coverage' },
  { label: 'Why RoadsideMC', href: '/#why' },
  { label: "Who It's For", href: '/#who' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
] as const

// Section 3 — scrolling name band. TEXT names only, never logos.
export const AUTO_BRANDS = ['Toyota', 'Ford', 'Chevrolet', 'Honda', 'Nissan'] as const
export const INSURERS = ['State Farm', 'GEICO', 'Progressive', 'Allstate', 'USAA'] as const

// Section 5 — How It Works
export const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Enroll',
    body: 'Upload customers by CSV or one at a time. VIN-based coverage, instant lookup.',
  },
  {
    step: '2',
    title: 'We administer',
    body: 'AI-powered dispatch, communications, and billing. You stay hands-off.',
  },
  {
    step: '3',
    title: 'Your customer gets served',
    body: 'By a fairly-paid, well-equipped operator who shows up right.',
  },
] as const

// Section 6 — Coverage
export const COVERAGE_TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum'] as const

export const PRIORITY_SERVICE = [
  { label: 'Home & non-emergency tows', level: 'Included' },
  { label: 'Breakdown, service now', level: 'Priority' },
  { label: 'Accident / emergency', level: 'Top priority' },
] as const

export const SERVICE_RANGE = [
  { label: 'Roadside Assistance', status: 'Live' },
  { label: 'Reimbursement', status: 'Coming' },
  { label: 'Accident Management', status: 'Coming' },
  { label: 'Specialized Vehicles: EV, motorcycle, RV', status: 'Coming' },
] as const

// Section 7 — Why RoadsideMC
export const WHY_POINTS = [
  {
    title: 'Operator-first = better service',
    body: 'Fair pay means better people show up.',
  },
  {
    title: 'Transparent',
    body: 'Line-item rates and real capacity data (CADS), not black-box dispatch.',
  },
  {
    title: 'AI-powered, human always available',
    body: 'Automation where it helps, a real person when it matters.',
  },
  {
    title: 'We own the tech',
    body: 'Dispatch, AI phone, marketing — one connected ecosystem.',
  },
] as const

// Section 8 — Testimonials (verbatim)
export const TESTIMONIALS = [
  {
    quote:
      'They flipped the motor club model upside down. By putting the towing company first — paying us significantly more and actually supporting our business — service levels went up across the board. The customer on the side of the road is the one who wins.',
    author: 'Towing Company Owner',
    initials: 'TC',
  },
  {
    quote:
      'For the first time, the company sending us the job is on our side. Better pay meant we could commit better trucks and better people to every call. Our response times and our customer ratings both climbed.',
    author: 'Fleet Operator, Towing & Recovery',
    initials: 'FO',
  },
  {
    quote:
      'The difference shows up where it matters — the person stranded on the road gets faster, better service, because the operator serving them is finally treated right.',
    author: 'Roadside Program Partner',
    initials: 'RP',
  },
] as const

// Section 9 — Who It's For
export const SEGMENTS = [
  'Insurers',
  'OEMs & Dealers',
  'Buy-Here-Pay-Here Finance',
  'Fleets & Rental',
] as const

// Section 10 — FAQ (verbatim)
export const FAQS = [
  {
    q: 'How does the white-label program work?',
    a: 'You enroll your customers under your own brand; we administer the roadside program behind the scenes — dispatch, communications, billing, and service. Your customers experience it as yours.',
  },
  {
    q: 'How fast can we launch?',
    a: 'Most partners can start enrolling quickly. Bulk CSV upload or single entry gets your book of customers covered right away. [Confirm timeline on a call.]',
  },
  {
    q: 'How are customers covered?',
    a: 'Coverage is vehicle-based, tied to the VIN, across four tiers (Bronze, Silver, Gold, Platinum). When a covered customer calls, we look them up instantly and see their tier and benefits.',
  },
  {
    q: 'What does it cost?',
    a: "Pricing depends on volume, tier mix, and program design. Book a call and we'll build a quote to fit your book of business.",
  },
  {
    q: 'Who actually performs the service?',
    a: 'Independent towing operators in the US Tow Alliance network — paid fairly and equipped with our technology, which is why service quality is higher.',
  },
  {
    q: 'What makes RoadsideMC different from other motor clubs?',
    a: "We're operator-first. Traditional clubs squeeze the operator; we support them with fair pay and technology. Better-treated operators deliver better service to your customers.",
  },
  {
    q: 'Is there real human support?',
    a: 'Yes. AI handles speed and routing; a live representative is always available to any party who needs one.',
  },
  {
    q: 'What about EVs, motorcycles, and RVs?',
    a: 'Specialized vehicle coverage is on our roadmap. Ask us about timing for your program.',
  },
] as const

// Contact placeholders — swap for real values before launch.
export const CONTACT = {
  email: 'hello@roadsidemc.com',
  phone: '(614) 555-0100',
} as const

export const ROLE_OPTIONS = [
  'Insurer',
  'OEM / Dealer',
  'Buy-Here-Pay-Here Finance',
  'Fleet / Rental',
  'Other',
] as const

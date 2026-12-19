// Shared site content: company details, navigation, home page copy.
// Wording follows the "Website Repositioning & Change Plan" document.
// Keep every public claim verifiable; see that document, sections 7-9.

export const company = {
  legalName: 'Raiseup Digital Solutions Private Limited',
  shortName: 'Raiseup',
  tagline: 'Your Strategic Business & Operations Partner in India',
  motto: ['Observe', 'Understand', 'Execute', 'Improve', 'Repeat'],
  site: 'https://www.raiseupdigital.com',
};

export const contact = {
  address: 'Gachibowli, Hyderabad, Telangana, India',
  addressLines: ['5th Floor, Shanta Sriram Building, Sy No: 126, PSR Prime Towers Rd, beside DLF, DLF Cyber City', 'Indira Nagar, Gachibowli, Hyderabad, Telangana 500032'],
  email: 'info@raiseupdigital.com',
  talentEmail: 'hr@raiseupdigital.com',
  phone: '091778 02020',
  phoneHref: 'tel:+919177802020',
  hours: 'Monday to Saturday, 10 am to 7 pm IST',
};

export const navLinks = [
  { label: 'About Raiseup', href: '/about' },
  { label: 'Our Services', href: '/services', dropdown: true },
  { label: 'India Operations', href: '/india-operations' },
  { label: 'Our Experience', href: '/experience' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

// Client logos (files in public/clients-images).
export const clients = [
  ['Aurobindo-Logo.png', 'Aurobindo'],
  ['Bhashyam_Blooms.png', 'Bhashyam Blooms'],
  ['Global_films.png', 'Global Films'],
  ['Guilty_ple.png', 'Guilty Pleasures'],
  ['HALEfoundation.png', 'HALE Foundation'],
  ['Pure-Earth-logo.png', 'Pure Earth'],
  ['THomes.png', 'T Homes'],
  ['acrewatch-logo.png', 'Acrewatch'],
  ['askdhyuti.png', 'Ask Dhyuti'],
  ['bingimallaprojects.png', 'Bingimalla Projects'],
  ['brightlands.png', 'Brightlands'],
  ['cafebelicious-logo.png', 'Cafe Belicious'],
  ['chaitanyafoodcourt.png', 'Chaitanya Food Court'],
  ['evvagreen.png', 'Evva Green'],
  ['fantaplay-logo.png', 'Fantaplay'],
  ['fixmylap-logo.png', 'Fix My Lap'],
  ['futurepropertyperalcity-logo.png', 'Future Property Pearl City'],
  ['ggstilities.png', 'GGS Utilities'],
  ['hi5coupons-logo.png', 'Hi5 Coupons'],
  ['hindustanrecylinghub.png', 'Hindustan Recycling Hub'],
  ['kalingapatnamretruant.png', 'Kalingapatnam Restaurant'],
  ['krysatal.png', 'Krystal'],
  ['kwilacorporationltd.png', 'Kwila Corporation Ltd'],
  ['livingheart-logo.png', 'Living Heart'],
  ['momiswowkitechen.png', 'Momis Wow Kitchen'],
  ['mssrealtors.png', 'MSS Realtors'],
  ['nrk-logo.png', 'NRK'],
  ['pearlcity-logo.png', 'Pearl City'],
  ['pizzario-logo.png', 'Pizzario'],
  ['prasanna-logo.png', 'Prasanna'],
  ['rasa-logo.png', 'Rasa'],
  ['samfit-logo.png', 'Samfit'],
  ['sapthagiri-logo.png', 'Sapthagiri'],
  ['skiltarget-logo.png', 'Skiltarget'],
  ['sreenidhiglobalschool-logo.png', 'Sreenidhi Global School'],
  ['srisairamhighschool-logo.png', 'Sri Sai Ram High School'],
  ['tak-logo.png', 'TAK'],
  ['trivana-logo.png', 'Trivana'],
  ['vishnavi-logo.png', 'Vishnavi'],
  ['visioneye-logo.png', 'Vision Eye'],
  ['zitatech-logo.png', 'Zitatech'],
];

// The seven service pillars (same names and order as the agreement).
export const services = [
  { n: '01', title: 'Media Planning & Buying', short: 'Media', href: '/services/media-buying', tone: 't-lilac', icon: 'tv', img: '/raiseup-images/Media Planning & Buying hero section.webp',
    text: 'Media strategy, channel planning and buying across digital and traditional media, with budgets paced and reported transparently.' },
  { n: '02', title: 'Business Strategy & Consulting', short: 'Strategy', href: '/services/business-strategy', tone: 't-splash', icon: 'clock', img: '/raiseup-images/Business Strategy & Consulting home page (1).webp',
    text: 'Growth strategy, market research, go-to-market planning and operational improvement recommendations.' },
  { n: '03', title: 'Digital Marketing Services', short: 'Digital', href: '/services/digital-marketing', tone: 't-ink', icon: 'trend', img: '/raiseup-images/Digital Marketing Services home page.webp',
    text: 'SEO, content, paid search, paid social and social media, with analytics and conversion recommendations.' },
  { n: '04', title: 'B2B Demand Generation', short: 'Demand', href: '/services/demand-generation', tone: 't-charlotte', icon: 'funnel', img: '/raiseup-images/B2B Demand Generation home page.webp',
    text: 'Target-account definition, multi-channel B2B campaigns, lead qualification and funnel reporting.' },
  { n: '05', title: 'Brand Consulting', short: 'Brand', href: '/services/brand-consulting', tone: 't-pink', icon: 'star', img: '/raiseup-images/Brand strategy consultation home page.webp',
    text: 'Positioning, messaging, identity and communication strategy, plus thought leadership and executive visibility.' },
  { n: '06', title: 'Executive & Technology Recruitment', short: 'Talent', href: '/services/tech-talent-search', tone: 't-yellow', icon: 'person', img: '/raiseup-images/Executive & Technology Recruitment home page.webp',
    text: 'Executive search and senior technology recruitment in India, from talent mapping to joining follow-up.' },
  { n: '07', title: 'India Market Entry & Business Support', short: 'India Operations', href: '/india-operations', tone: 't-red', icon: 'globe', img: '/raiseup-images/India Market Entry & Business Support.webp',
    text: 'Market-entry research, coordination of local advisers and vendors, and ongoing business support in India.' },
];

// Home: "How We Work" (change plan, section 5).
export const steps = [
  { title: 'Discovery', text: 'We understand your objectives, context and constraints before recommending an approach.' },
  { title: 'Scope and SOW', text: 'Scope, deliverables, timelines and responsibilities are agreed in a statement of work.' },
  { title: 'Delivery', text: 'Raiseup personnel and approved specialist associates deliver the agreed work, coordinated by one team.' },
  { title: 'Reporting and review', text: 'Regular reporting and reviews keep progress visible, so we can improve and plan what comes next.' },
];

export const sectors = ['BFSI', 'Real estate', 'Healthcare', 'Education', 'SaaS and IT', 'Retail and D2C', 'Hospitality', 'Manufacturing'];

export const sectorImgs = {
  BFSI: '1563013544-824ae1b704d3',
  'Real estate': '1486406146926-c627a92ad1ab',
  Healthcare: '1576091160550-2173dba999ef',
  Education: '1503676260728-1c00da094a0b',
  'SaaS and IT': '1555066931-4365d14bab8c',
  'Retail and D2C': '1556745757-8d76bdb6984b',
  Hospitality: '1566073771259-6a8506099945',
  Manufacturing: '1586528116311-ad8dd3c8310d',
};


export const faqs = [
  { q: 'What does Raiseup do?', a: 'Raiseup Digital Solutions is a Hyderabad-headquartered business services company. We support organisations across media planning and buying, digital marketing, business strategy, B2B demand generation, brand consulting, executive and technology recruitment, and India market entry and business support.' },
  { q: 'Who do you work with?', a: 'Indian and international organisations looking to strengthen their market presence, generate demand, access specialist talent or coordinate business activities in India.' },
  { q: 'Who delivers the work?', a: 'Depending on the assignment, work is delivered by Raiseup personnel and approved specialist associates or service providers, coordinated by our team.' },
  { q: 'Can you support organisations entering India?', a: 'Yes. We provide market-entry research and orientation, coordinate local advisers, vendors and service providers, and offer ongoing administrative support where agreed. Legal, tax and accounting advice is provided by qualified professionals we coordinate with.' },
  { q: 'Do you guarantee results?', a: 'We do not guarantee specific reach, leads, sales, hiring or expansion outcomes. We agree objectives and measures with you at the start and report transparently on progress.' },
  { q: 'How do we get started?', a: 'Share your requirements through our contact page. We arrange a discovery conversation, agree scope in a statement of work and then begin delivery.' },
];

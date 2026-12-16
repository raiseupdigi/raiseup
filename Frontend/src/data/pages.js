// Content for the About, Work and Contact pages.

export const about = {
  hero: {
    eyebrow: 'About Raise Up Digital',
    title: 'We raise brands. And the teams behind them.',
    sub: 'Raise Up Digital is an integrated media and growth agency based in Hyderabad. We bring media buying, digital, strategy, demand, brand and tech hiring together, so growing companies get big-agency thinking with founder-level attention.',
    imgs: ['1557804506-669a67965ba0', '1556761175-5973dc0f32e7', '1531482615713-2afd69097998'],
  },
  stats: [
    { end: 2018, label: 'Year founded', plain: true },
    { end: 150, suffix: '+', label: 'Brands partnered' },
    { end: 60, suffix: '+', label: 'Specialists on the team' },
    { end: 8, label: 'Countries served' },
  ],
  mission: 'Help ambitious brands grow faster and smarter, with media and marketing that answer to business results.',
  vision: "To be India's most trusted growth partner for brands that want to lead their category.",
  missionImg: '1559136555-9303baea8ebd',
  values: [
    { title: 'Business first', text: 'We judge our work by your revenue, pipeline and brand strength, not by awards or clicks.' },
    { title: 'Full transparency', text: 'Clear costs, honest reports and straight answers, even when the news is hard.' },
    { title: 'Craft and speed', text: 'Senior people do the work. We move fast without cutting corners.' },
    { title: 'True partnership', text: 'We work as an extension of your team and stay for the long run.' },
  ],
  leaders: [
    { name: 'Arjun Mehta', role: 'Founder and CEO', text: '20 years across media, marketing and business growth for Indian and global brands.', img: '1500648767791-00dcc994a43e' },
    { name: 'Priya Nair', role: 'Head of Media', text: 'Has planned and bought media for leading FMCG, auto and real estate brands.', img: '1573496359142-b8d87734a5a2' },
    { name: 'Rahul Verma', role: 'Head of Digital and Growth', text: 'Leads SEO, GEO, performance and social programmes for B2B and B2C clients.', img: '1506794778202-cad84cf45f1d' },
    { name: 'Sneha Reddy', role: 'Head of Talent Search', text: 'Has placed senior tech leaders at product firms, GCCs and fast-growing startups.', img: '1580489944761-15a19d654956' },
  ],
  careersImg: '1531545514256-b1400bc00f31',
};

export const workFilters = ['All work', 'Media buying', 'Digital', 'Strategy', 'Demand gen', 'Brand', 'Tech talent'];

export const cases = [
  {
    filter: 'Media buying', tone: 'lilac', metric: { end: 42, suffix: '%' },
    cap: 'Lift in reach across 6 southern states', tag: 'FMCG · Media buying',
    title: 'Northwind Foods: a festive launch on TV, radio and OTT',
    text: 'A new snack range needed fast reach in the south. We ran regional TV, FM and OTT as one plan and cut cost per rating point by 18%.',
    img: '1593359677879-a4bb92f829d1', service: 'media-buying',
  },
  {
    filter: 'Digital', tone: 'splash', metric: { end: 3.4, decimals: 1, suffix: 'x' },
    cap: 'Growth in organic and AI search traffic', tag: 'Telecom · Digital marketing',
    title: 'Orbitel Telecom: winning search for every plan and city',
    text: 'Orbitel was invisible for high-intent plan searches. We rebuilt its city and plan pages for SEO and GEO, and it now shows up in AI answers.',
    img: '1516321318423-f06f85e504b3', service: 'digital-marketing',
  },
  {
    filter: 'Demand gen', tone: 'charlotte', metric: { end: 3.2, decimals: 1, suffix: 'x' },
    cap: 'Growth in sales-qualified leads in two quarters', tag: 'SaaS · Demand generation',
    title: 'Zentrix Labs: an ABM engine for enterprise IT buyers',
    text: 'We mapped 300 target accounts and ran LinkedIn ABM with tailored content. Sales-qualified leads grew 3.2 times in two quarters.',
    img: '1488590528505-98d2b5aba04b', service: 'demand-generation',
  },
  {
    filter: 'Brand', tone: 'pink', metric: { end: 27, suffix: '%' },
    cap: 'Rise in unaided brand awareness', tag: 'Hospitality · Brand consulting',
    title: 'Saffron Stays: a repositioning for premium travellers',
    text: 'A sharper position, voice and identity moved Saffron Stays from budget to boutique. Direct bookings rose within one season.',
    img: '1520250497591-112f2f40a3f4', service: 'brand-consulting',
  },
  {
    filter: 'Strategy', tone: 'yellow', metric: { end: 4 },
    cap: 'New cities launched in 12 months', tag: 'Healthcare · Business strategy',
    title: 'MedAxis Health: a go-to-market plan for tier-2 cities',
    text: 'We sized demand across 20 cities and built a phased entry plan. MedAxis opened in four new cities on time and on budget.',
    img: '1576091160550-2173dba999ef', service: 'business-strategy',
  },
  {
    filter: 'Tech talent', tone: 'orange', metric: { end: 45, suffix: ' days' },
    cap: 'To close a confidential CTO hire', tag: 'Fintech · Tech talent search',
    title: 'BluePeak Finance: hiring a CTO for a digital lending launch',
    text: 'A confidential search across 120 profiles led to a shortlist of five. The new CTO joined in 45 days and now leads a 60-member team.',
    img: '1563013544-824ae1b704d3', service: 'tech-talent-search',
  },
];

export const awards = [
  { title: 'Integrated Media Campaign of the Year', by: 'Hyderabad Marketing Awards', year: '2025' },
  { title: 'Best B2B Demand Programme', by: 'South India Digital Summit', year: '2025' },
  { title: 'Emerging Agency of the Year', by: 'Telangana Business Excellence Awards', year: '2024' },
  { title: 'Best Use of Regional Media', by: 'Media Buying Forum India', year: '2024' },
];

export const contactPage = {
  serviceOptions: ['Media buying', 'Digital marketing', 'Business strategy', 'Demand generation', 'Brand consulting', 'Tech talent search', 'Careers', 'Something else'],
  office: ['5th Floor, Shanta Sriram Building, Sy No: 126, PSR Prime Towers Rd, beside DLF, DLF Cyber City', 'Indira Nagar, Gachibowli, Hyderabad, Telangana 500032'],
  hours: 'Monday to Saturday, 10 am to 7 pm IST',
  talentEmail: 'hr@raiseupdigital.com',
  officeImg: '1497366811353-6870744d04b2',
  steps: [
    { title: 'We review your brief', text: 'A senior team member reads your message and checks the right fit.' },
    { title: 'Discovery call', text: 'We talk through your goals, market and timelines.' },
    { title: 'Your plan', text: 'You get a clear proposal with scope, approach and next steps.' },
  ],
};

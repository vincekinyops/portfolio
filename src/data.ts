// All the text on the site lives here. Edit this file to update the portfolio.

export const me = {
  name: 'Mark Vincent Quinopa',
  short: 'Mark',
  role: 'Senior full-stack & mobile engineer',
  location: 'Philippines',
  status: 'Open to remote work',
  email: 'vince@qmade.dev',
  linkedin: 'https://linkedin.com/in/mvquinopa',
  github: '', // add your GitHub profile URL here to show it
  resume: '/Mark_Vincent_Quinopa_Resume.pdf',
};

// Company logos (public/logos/). Shown in one color. h = display height in px, tuned so they look the same size.
export const teams = [
  { name: 'Bridgit · Australia', logo: '/logos/bridgit.svg', w: 148, h: 50, size: 28, href: 'https://www.bridgit.com.au/' },
  { name: 'Fresh Clinics · Australia', logo: '/logos/fresh.svg', w: 220, h: 50, size: 30, href: 'https://www.freshclinics.com/' },
  { name: 'GrowSari · Philippines', logo: '/logos/growsari.svg', w: 638.36, h: 152.29, size: 22, href: 'https://growsari.com/' },
  { name: 'TGP · The Generics Pharmacy, Philippines (via GrowSari)', logo: '/logos/tgp.svg', w: 2400, h: 1008, size: 24, href: 'https://tgp.com.ph/' },
  { name: 'Bhapi · Europe', logo: '/logos/bhapi.svg', w: 872, h: 456, size: 30, href: 'https://bhapi.com/' },
  { name: 'Lanex · Philippines & Japan', logo: '/logos/lanex.svg', w: 118, h: 50, size: 34, href: 'https://lanexcorp.com/' },
  { name: 'DNA Micro · USA', logo: '/logos/dnamicro.svg', w: 1936, h: 324, size: 21, href: 'https://www.dnamicro.com/' },
];

export type Link = { label: string; href: string };

export type Feature = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  points: string[];
  stack: string[];
  ai: string;
  links?: Link[];
  note?: string;
};

// Recent side projects, built with AI as a pair programmer. Each one has its own art in index.astro (matched by id).
export const features: Feature[] = [
  {
    id: 'kmc',
    name: 'KMC Electro Mech',
    kind: 'Business platform · Live',
    blurb:
      'The company website plus the back office behind it: quotes, suppliers, sales and ledger. Every push to main goes live.',
    points: [
      'Sales with landed costs, profit and overdue payment follow-ups',
      'Ledger for both offices: bills, income statement, balance sheet and tax Form 2307',
      'Quotation PDFs sent from the company inbox through the Gmail API',
      '"Kate", an AI sales chatbot (Llama 3.3 on Workers AI), plus an AI product finder',
    ],
    stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'Supabase', 'Workers AI'],
    ai: 'Built and kept running with Claude Code. AI inside it, too.',
    links: [{ label: 'kmcelectro.com', href: 'https://www.kmcelectro.com' }],
  },
  {
    id: 'plik',
    name: 'Plik – Receipt Organizer',
    kind: 'iOS app · On the App Store',
    blurb:
      'Turns GCash and Maya payment screenshots into searchable receipts. Everything is read on the phone; nothing leaves it.',
    points: [
      'On-device text reading with Apple Vision, in a custom Swift module',
      'Share extension, plus background scanning with a Live Activity',
      'Receipt parser covered by tests built from real receipts',
    ],
    stack: ['Expo', 'React Native', 'Swift', 'SQLite'],
    ai: 'From first line of code to App Store review in under a week.',
    links: [{ label: 'App Store', href: 'https://apps.apple.com/ph/app/plik-receipt-organizer/id6841847789' }],
  },
  {
    id: 'ledger',
    name: 'KMC Ledger',
    kind: 'iOS app · Private, in daily use',
    blurb: 'A pocket version of the company ledger, talking to the same back end as the website.',
    points: [
      'Email-code login and Face ID lock',
      'Push reminders for bills from a daily cron',
      'Over-the-air updates, plus forced updates for old builds',
    ],
    stack: ['Expo', 'React Native', 'TypeScript', 'EAS'],
    ai: 'Built with Claude Code as my pair programmer.',
    note: 'Made for the company, so it is not listed publicly.',
  },
  {
    id: 'wildroad',
    name: 'Wild Road',
    kind: 'Game · Just for fun',
    blurb:
      'A one-tap road game. Wild animals run onto the road; tap them away, but spare the pets. Built for fun.',
    points: [
      'Pseudo-3D road drawn in code, segment by segment',
      'Every animal is hand-written SVG',
      'One tap control, so it plays the same on phone and desktop',
    ],
    stack: ['Godot 4', 'GDScript', 'SVG'],
    ai: 'Prototyped with Claude Code. I play-test and tune the feel.',
  },
  {
    id: 'brand',
    name: 'KMC brand kit',
    kind: 'Design',
    blurb: 'Logo, calling cards and ID cards for the company, made as code and exported for print.',
    points: ['Logo in full, wide and mark versions', 'Print-ready calling card and ID card'],
    stack: ['SVG', 'HTML', 'Print'],
    ai: 'Drawn as code with AI help, tuned by eye.',
  },
];

export type Job = {
  org: string;
  role: string;
  dates: string;
  about: string;
  points: string[];
  stack?: string[];
  where: string;
  stamp: string; // passport stamp on the timeline
};

export const jobs: Job[] = [
  {
    org: 'Bridgit',
    stamp: 'AU',
    where: 'Australia',
    role: 'Full-Stack Engineer',
    dates: 'Mar 2026 – Dec 2026',
    about:
      'Bridgit lends homeowners the money for their next home before their current one sells, whether they are upsizing or downsizing. I built the systems that run those loans.',
    points: [
      'Broker portal: where brokers, the main users, apply for loans on behalf of their customers',
      'Customer portal: where customers follow the status and progress of their loan',
      'CRM: where credit officers and admins review and manage every loan application',
      'Built Stripe payment flows and worked on Adam, the AI assistant that helps with loan calculations',
      'Owned features end to end, from design to deploy, and caught gaps in user-journey reviews',
      'Wrote unit and integration tests with Jest for the NestJS and Next.js code',
    ],
    stack: ['Next.js', 'NestJS', 'React', 'Vite', 'shadcn/ui', 'Jest', 'Stripe', 'Vercel'],
  },
  {
    org: 'Fresh Clinics',
    stamp: 'AU',
    where: 'Australia',
    role: 'Mobile Developer (iOS)',
    dates: 'Jul 2022 – Feb 2026',
    about: 'Native iOS app that dermatology clinicians and nurses use to run treatments.',
    points: [
      'Built clinical features for treatments and drug records, where every value must be right',
      'Reworked nurse screens to make daily tasks faster and the code easier to change',
      'Shaped API contracts with the backend team and shipped through CI/CD pipelines and TestFlight',
    ],
    stack: ['Swift', 'UIKit', 'SwiftUI', 'REST', 'CI/CD'],
  },
  {
    org: 'Growsari',
    stamp: 'PH',
    where: 'Philippines',
    role: 'Software Developer',
    dates: 'Jul 2022 – Jun 2024',
    about: 'Internal ordering system for TGP (The Generics Pharmacy) franchise stores: mobile app, web portal and admin.',
    points: [
      'Features across logistics, ordering, payments and ticketing',
      'Node.js microservices on AWS Lambda with GraphQL',
      'Workflows and data on AWS: Step Functions, DynamoDB, S3 and SQS, monitored with CloudWatch',
      'Scheduled file sync with SAP over SFTP',
      'GitLab CI pipelines (YAML) that build and deploy the services on every push',
      'Screens in the React Native app and the React admin portals',
    ],
    stack: ['Node.js', 'GraphQL', 'AWS Lambda', 'Step Functions', 'DynamoDB', 'React Native', 'React', 'GitLab CI'],
  },
  {
    org: 'Bhapi',
    stamp: 'EU',
    where: 'Europe',  // per Mark; Bhapi site gives no country
    role: 'Part-time Developer',
    dates: 'Jun 2022 – Feb 2026',
    about: 'Social and learning app for families, with blockchain rewards.',
    points: [
      'Designed and built NFT minting and blockchain APIs on Polygon and Stellar',
      'Parental controls, messaging and push notifications in React Native',
      'AI features with Google Gemini in the Node.js API',
    ],
    stack: ['React Native', 'Node.js', 'MongoDB', 'Polygon', 'Stellar', 'Gemini'],
  },
  {
    org: 'Lanex',
    stamp: 'JP',
    where: 'Philippines · Japan clients',
    role: 'Software Developer · Philippines & Japan',
    dates: 'Sep 2017 – Jun 2022',
    about: 'iOS, React and full-stack work for Japanese enterprise clients.',
    points: [
      'ReDOCS for Japan Railway: core developer on the main iPad app, owned App Store releases',
      'Kuroshio: live GPS tracking with Google Maps for a logistics app',
      'Saitama Medical University: patient-management web and mobile features',
      'Worked directly with clients on requirements, estimates and delivery',
    ],
    stack: ['Swift', 'React', 'Node.js', 'Google Maps'],
  },
  {
    org: 'DNA Micro',
    stamp: 'US',
    where: 'USA',
    role: 'Junior Web Developer',
    dates: 'Oct 2015 – Sep 2017',
    about: 'Where it started.',
    points: ['REST APIs in Node.js and pages in React', 'Prototypes for internal R&D'],
    stack: ['Node.js', 'React'],
  },
];

// Team and client projects, shown as small cards under "Work".
export const clientWork = [
  { name: 'ReDOCS', for: 'Japan Railway · Japan', what: 'iPad app for rail work, with new computation modules', tag: 'iOS', art: 'train' },
  { name: 'Clinician app', for: 'Fresh Clinics · Australia', what: 'Treatment and drug workflows for nurses', tag: 'iOS', art: 'pulse' },
  { name: 'Loan CRM + portals', for: 'Bridgit · Australia', what: 'Bridging loans: broker and customer portals, CRM for credit officers', tag: 'Full stack', art: 'loan' },
  { name: 'TGP ordering system', for: 'The Generics Pharmacy · Philippines', what: 'Internal ordering, logistics and SAP sync for franchise stores', tag: 'Full stack', art: 'boxes' },
  { name: 'Family app', for: 'Bhapi · Europe', what: 'NFT rewards, parental controls, Gemini AI', tag: 'Mobile · Web3', art: 'coin' },
  { name: 'Live tracking', for: 'Kuroshio · Japan', what: 'Real-time GPS on a map for deliveries', tag: 'Mobile', art: 'gps' },
  { name: 'Patient system', for: 'Saitama Medical Univ. · Japan', what: 'Patient management on web and mobile', tag: 'Web · Mobile', art: 'queue' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Mobile', items: ['Swift', 'SwiftUI', 'UIKit', 'React Native', 'Expo', 'EAS', 'Push', 'Face ID', 'SQLite', 'App Store'] },
  { group: 'Front end', items: ['TypeScript', 'React', 'Next.js', 'Astro', 'Vite', 'Tailwind', 'shadcn/ui', 'Apollo'] },
  { group: 'Back end', items: ['Node.js', 'NestJS', 'GraphQL', 'REST', 'WebSockets', 'PostgreSQL', 'MongoDB', 'Redis', 'Stripe'] },
  { group: 'Cloud', items: ['Cloudflare Workers', 'R2', 'Supabase', 'AWS Lambda', 'Step Functions', 'DynamoDB', 'S3', 'SQS', 'CloudWatch', 'Vercel', 'Docker'] },
  { group: 'AI', items: ['Claude Code', 'Workers AI', 'Gemini', 'LLM search & extraction', 'Apple Vision OCR'] },
  { group: 'Shipping safely', items: ['CI/CD', 'GitLab CI', 'Jest', 'Unit & integration tests', 'EAS Build & Update', 'Staging (UAT)', 'Zero Trust', 'JWT & OTP', '2FA', 'Rate limiting', 'Code review'] },
];

// How I ship. Shown under the skills.
export const habits = [
  {
    title: 'CI/CD',
    text: 'Every push builds and deploys on its own. At Growsari I wrote the GitLab CI pipelines for our services, and Fresh Clinics shipped through CI/CD too. On my own projects: preview deploys, a staging copy for risky changes, and EAS for app builds, store submits and OTA updates.',
  },
  {
    title: 'Automated tests',
    text: "At Bridgit I wrote unit and integration tests with Jest for NestJS and Next.js. Plik's receipt reader is tested against real receipts. AI writes tests fast; I check they test the right thing.",
  },
  {
    title: 'Security habits',
    text: 'Admin pages behind Zero Trust sign-in and JWT checks. Login lockouts, rate limits and bot checks on anything public. Secrets stay out of code, staff see only what they need, and AI features get cost caps.',
  },
];

// Spoken languages. `short` is for the fit check; `line` is shown on the page.
export const spoken = {
  short: 'English (fluent), Japanese (basic; studied for the JLPT N5)',
  line: "English, fluent. Japanese, basic: I failed the JLPT N5, but I can ask “ikura desu ka?” and order a “nama biru, onegaishimasu.”",
};

export type Status = 'Live' | 'In progress' | 'Demo' | 'Academic' | 'Prototype'

export const profile = {
  name: 'Fardin Haider',
  location: 'Dhaka, Bangladesh',
  role: 'CSE student at North South University',
  headline: 'Building practical software and automations.',
  intro:
    'I build useful web tools and connect everyday apps with workflow automation, focusing on clear solutions to real, repetitive problems.',
  email: 'rdautomation.hdr@gmail.com',
  links: {
    email: 'mailto:rdautomation.hdr@gmail.com',
    linkedin: 'https://www.linkedin.com/in/fardin-haider',
    whatsapp: 'https://wa.me/8801881014724',
    github: 'https://github.com/fardin-haider',
    upwork: 'https://www.upwork.com/freelancers/~01c9feb3a5408e9faa',
    rdInvoice: 'https://invoice-site-demo.netlify.app',
  },
}

export const about = [
  "I'm a first-year Computer Science & Engineering student at North South University in Dhaka, and the founder of RD Group, a small venture I run alongside my studies. Most of my building happens through RD Automation, where I design n8n workflows for small businesses: lead intake, outreach, content pipelines and customer messaging.",
  'When my own digital-goods store outgrew spreadsheets, I built RD Invoice, a full-stack invoicing app that is now live and used daily. I build with AI-assisted tools like Codex and Claude, and I try to be clear about what I designed, tested and learned along the way.',
  'I prefer scoped work with a visible deliverable, and I would rather be honest about what a system can and cannot do than oversell it.',
]

export const flagship = {
  name: 'RD Invoice',
  status: 'Live' as Status,
  summary:
    'A lean invoicing system built for RD Store, replacing Invoice Ninja and Excel-based sales and cost tracking. Solo build, in daily real-world use.',
  url: 'https://invoice-site-demo.netlify.app',
  features: [
    'Invoices with 3 PDF designs, generated in the browser',
    'Public shareable invoice links, sent via WhatsApp',
    'Partial payments, refunds, receipts and expense tracking',
    'Localized for Bangladesh: BDT, cash, bank, bKash and Nagad',
    'Supabase with Row-Level Security and a dedicated security-hardening phase',
    '170+ automated tests with Vitest and PGlite',
  ],
  process:
    'Built in four planned phases, with each plan reviewed before implementation. Codex handled much of the implementation; I owned the scope, architecture decisions, review and testing.',
  stack: [
    'React 19',
    'TypeScript',
    'Vite 7',
    'Tailwind 4',
    'shadcn/ui',
    'TanStack Query',
    'React Hook Form',
    'Zod',
    'Supabase',
    'Netlify Functions',
  ],
}

export type Project = {
  name: string
  context: string
  status: Status
  description: string
  flow?: string[]
  tags: string[]
}

export const automations: Project[] = [
  {
    name: 'AI Outbound Sales Pipeline',
    context: 'RD Automation',
    status: 'Prototype',
    description:
      'Finds local businesses and moves them toward a booked call, using a modular sub-workflow architecture on a free-tier stack.',
    flow: ['Google Maps scrape', 'AI cold email', 'WhatsApp follow-up', 'Calendar booking'],
    tags: ['n8n', 'Gemini', 'Sub-workflows'],
  },
  {
    name: 'AI Newsletter Pipeline',
    context: 'RD Automation',
    status: 'Prototype',
    description:
      'Collects sources, drafts content with Gemini, pulls imagery and hands off delivery to an email platform. A version of this shipped as a small newsletter automation gig.',
    flow: ['Apify sources', 'Gemini 2.5 Flash', 'Unsplash images', 'Beehiiv / Mailchimp'],
    tags: ['n8n', 'Gemini', 'Apify', 'Unsplash API'],
  },
  {
    name: 'Prospect-Mining Workflow',
    context: 'RD Automation',
    status: 'Prototype',
    description:
      'Analyses public reviews of local businesses to surface pain points that an automation could realistically fix.',
    flow: ['Apify reviews', 'Gemini analysis', 'Opportunity list'],
    tags: ['n8n', 'Apify', 'Gemini'],
  },
  {
    name: 'Facebook Comment-to-DM',
    context: 'n8n + Meta Messenger API',
    status: 'In progress',
    description:
      'Replies to post comments with a private message, a common lead-capture pattern for Bangladeshi SMEs. Built and webhook-verified; VPS deployment with Docker and HTTPS is next.',
    flow: ['Comment webhook', 'Filter', 'Messenger DM'],
    tags: ['n8n', 'Meta API', 'Webhooks'],
  },
  {
    name: 'Lead Capture & Notifications',
    context: 'n8n / Make.com',
    status: 'Prototype',
    description:
      'Takes form or booking data, normalizes it, checks for duplicates and logs it to a spreadsheet CRM before notifying by email. Ran on a locally self-hosted n8n instance.',
    flow: ['Webhook / Calendly', 'Normalize', 'Duplicate check', 'Sheets + Gmail'],
    tags: ['n8n', 'Make.com', 'Google Sheets', 'Gmail'],
  },
  {
    name: 'WhatsApp Triage Bot',
    context: 'Concept case study',
    status: 'Demo',
    description:
      'Sorts incoming WhatsApp messages and routes them to the right place. Built as a demonstration, not for a client.',
    tags: ['n8n', 'WhatsApp'],
  },
]

export const academic: Project[] = [
  {
    name: 'FederalRegistryFX',
    context: 'CSE215 lab capstone · Team',
    status: 'Academic',
    description:
      'Desktop registry and access-control app with role-based access control, binary file persistence and a custom-styled JavaFX interface.',
    tags: ['Java', 'JavaFX', 'CSS', 'Serialization'],
  },
  {
    name: 'JavaFX Battleship',
    context: 'CSE215 · Team of 3',
    status: 'Academic',
    description:
      'Our proposal was picked by the instructor from three options. I wrote it, including the OOP class skeleton and incremental build phases.',
    tags: ['Java', 'JavaFX', 'OOP'],
  },
  {
    name: 'C CRUD Database',
    context: 'Structured programming',
    status: 'Academic',
    description:
      'Command-line CRUD record system in C using custom structs and persistent text-file storage.',
    tags: ['C', 'Structs', 'File I/O'],
  },
  {
    name: 'NSU CGPA Calculator',
    context: 'Single-file web tool',
    status: 'Prototype',
    description: "A CGPA calculator for NSU students, styled in the university's navy and gold.",
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const otherBuilds = [
  'JavaFX Scientific Calculator',
  'DBaaS Management Portal: architecture & requirements',
  'Interactive PHY107 formula cheat sheet',
]

export const skills: { group: string; level: string; items: string[] }[] = [
  {
    group: 'Automation & AI',
    level: 'Hands-on experience',
    items: ['n8n', 'Make.com', 'Gemini API', 'Apify', 'Webhooks', 'REST APIs', 'Meta Messenger API', 'Beehiiv API'],
  },
  {
    group: 'Frontend',
    level: 'Working knowledge',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Zod', 'HTML / CSS'],
  },
  {
    group: 'Backend & Data',
    level: 'Working knowledge',
    items: ['Supabase', 'PostgreSQL', 'Row-Level Security', 'Netlify Functions', 'Google Sheets'],
  },
  {
    group: 'Languages',
    level: 'Academic & self-taught',
    items: ['Java', 'C', 'C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    group: 'Tooling',
    level: 'Daily use',
    items: ['Git & GitHub', 'Vitest', 'IntelliJ IDEA', 'Codex', 'Claude', 'DNS & Google Workspace'],
  },
]

export const ventures = [
  {
    name: 'RD Automation',
    description:
      'Practical n8n workflow automation for small businesses, with bilingual Bengali–English content aimed at Bangladeshi business owners.',
  },
  {
    name: 'RD Store',
    description:
      'A small digital-goods store on Discord and Facebook selling subscriptions and game gifts. It runs on RD Invoice.',
  },
  {
    name: 'RD Publications',
    description: 'The planned publishing arm for future book and digital-content releases.',
  },
]

export const experience = [
  {
    role: 'Founder',
    org: 'RD Group',
    period: '2025 – Present',
    detail: 'Running RD Automation and RD Store alongside university.',
  },
  {
    role: 'HR Sub-Team Lead',
    org: 'Craftly Robot',
    period: '2026',
    detail: 'Coordinating a sub-team on onboarding, task allocation and internal communication.',
  },
  {
    role: 'General Member',
    org: 'NSU Computer & Engineering Club',
    period: 'Nov 2026 – Present',
    detail:
      'Promoted from Probationary Member (Apr – Nov 2026). Volunteered at Cybernauts 2026, helping plan the orientation booth, and took part in prep for its Jeopardy-style CTF.',
  },
  {
    role: 'Private Tutor',
    org: 'Cambridge curriculum',
    period: '2026',
    detail: 'One-on-one primary-level teaching across core subjects.',
  },
]

export const learning = [
  {
    title: 'Cybersecurity',
    detail:
      'Learning forensics and OSINT through TryHackMe rooms such as OhSINT and Sakura, plus Jeopardy-style CTFs. Next up: a log analyzer as my first defensive project.',
  },
  {
    title: 'Writing',
    detail:
      'Published author. I am drafting a Bangla slice-of-life novel about two students navigating family expectations, with a dark-fantasy story in the wings.',
  },
]

export const education = {
  school: 'North South University, Dhaka',
  degree: 'B.Sc. in Computer Science & Engineering · 2025 – Present',
  coursework: [
    'Object-Oriented Programming (CSE215)',
    'Data Structures & Algorithms (CSE225)',
    'Discrete Mathematics (CSE173)',
    'Structured Programming (CSE174)',
    'Calculus I & II',
    'Linear Algebra',
    'Physics I',
  ],
  prior: 'HSC · Monipur High School & College · GPA 5.00 / 5.00',
}

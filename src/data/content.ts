// ── ITURI TECH — central, editable site content ──────────────────────────────
// Update contact details, socials, products and services here; every page
// reads from this file. Nothing below fabricates clients, stats or awards.
export const SITE = {
  name: 'ITURI TECH',
  tagline: 'Technology Beyond Boundaries.',
  headline: 'Building the Digital Foundations of Tomorrow.',
  url: 'https://ituritech.top',
  // Configurable contact details — replace with the real business inbox.
  email: 'hello@ituritech.top',
  phoneDisplay: '01709-202140',
  phoneIntl: '+8801709202140',
  whatsapp: 'https://wa.me/8801709202140',
  location: 'Bangladesh — working worldwide',
  socials: [
    { label: 'WhatsApp', url: 'https://wa.me/8801709202140' },
    { label: 'GitHub', url: 'https://github.com/dmoshiur' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dmoshiur' },
    { label: 'X / Twitter', url: 'https://x.com/d_moshiur' },
    { label: 'Facebook', url: 'https://www.facebook.com/md.moshiur.rahman.mohi/' },
  ],
}

export type Product = {
  slug: string; name: string; mark: string; category: string; status: 'In Development' | 'Private Beta' | 'Available' | 'Concept';
  short: string; long: string[]; features: string[]; image: string;
}
export const PRODUCTS: Product[] = [
  { slug: 'qorvyna-ai', name: 'QORVYNA AI', mark: 'Q', category: 'AI & Intelligent Systems', status: 'In Development',
    short: 'An AI assistant and intelligent agent platform — built to reason, act, and work alongside people.',
    long: ['QORVYNA AI is ITURI TECH’s intelligent assistant and agent platform. It is being built to go beyond chat: understanding goals, working across tools, and completing multi-step tasks under human direction.',
      'The platform explores agent workflows, integrations with everyday software, and a local-first mindset — so intelligence can live close to the data it serves, not only in distant clouds.'],
    features: ['Conversational AI assistant', 'Agent workflows & task automation', 'Tool and API integrations', 'Local AI infrastructure exploration', 'Productivity-focused design'],
    image: '/images/ai-systems.jpg' },
  { slug: 'ituri-mail', name: 'ITURI MAIL', mark: 'M', category: 'Email Infrastructure', status: 'In Development',
    short: 'Self-hosted email infrastructure — business email, webmail and a developer email API on your own domain.',
    long: ['ITURI MAIL is ITURI TECH’s email infrastructure platform: business email hosting on custom domains, managed from a clean webmail and admin experience, on infrastructure we operate ourselves.',
      'For developers, ITURI MAIL is being built with SMTP services and a transactional email API — so applications can send receipts, alerts and notifications through the same dependable system.'],
    features: ['Business email on your domain', 'Self-hosted mail infrastructure', 'Webmail & mailbox management', 'SMTP services', 'Transactional email API for developers'],
    image: '/images/engineering.jpg' },
  { slug: 'qurvanta', name: 'QURVANTA', mark: 'Qv', category: 'Education Software', status: 'In Development',
    short: 'A Quran learning and educational platform — structured, respectful, and built for consistent daily learning.',
    long: ['QURVANTA is a Quran learning platform designed around clarity and consistency: structured lessons, guided reading, and progress that learners can follow at their own pace.',
      'It is part of ITURI TECH’s commitment to education software that serves real communities with care and craft.'],
    features: ['Structured Quran learning paths', 'Guided reading experience', 'Progress tracking for learners', 'Clean, distraction-free design', 'Built for daily consistency'],
    image: '/images/vision-horizon.jpg' },
  { slug: 'apexityedu', name: 'ApexityEdu', mark: 'A', category: 'Education Software', status: 'In Development',
    short: 'Education management software for institutions — students, classes, and operations in one system.',
    long: ['ApexityEdu is education management software being developed for schools and learning institutions: student records, class organisation, and the everyday administration that keeps an institution running.',
      'The goal is simple — replace scattered spreadsheets and paper processes with one dependable system.'],
    features: ['Student & class management', 'Institution administration', 'Records and organisation tools', 'Designed for schools & academies', 'Web-based, accessible anywhere'],
    image: '/images/cloud-abstract.jpg' },
  { slug: 'bloodora', name: 'BloodOra', mark: 'B', category: 'Community Platform', status: 'In Development',
    short: 'A blood donation and community platform — connecting donors and people in need, faster.',
    long: ['BloodOra is a community platform for blood donation: helping people in urgent need find willing donors nearby, and helping donors stay connected to the community they serve.',
      'It is a social-impact project from ITURI TECH — technology built to be useful where usefulness matters most.'],
    features: ['Donor & request matching', 'Community-driven network', 'Urgent request visibility', 'Built for local communities', 'Social-impact by design'],
    image: '/images/interactive.jpg' },
]

export type Service = {
  slug: string; index: string; name: string; tag: string; short: string; long: string[]; includes: string[]; audience: string; closing: string; image: string;
}
export const SERVICES: Service[] = [
  { slug: 'software-development', index: '01', name: 'Software & Development', tag: 'Websites, web apps, SaaS, APIs and custom software — engineered end to end.',
    short: 'Website and web application development, custom and enterprise software, SaaS platforms, e-commerce, APIs, backend systems, databases, mobile and desktop applications — plus long-term maintenance.',
    long: ['Every product starts as software. ITURI TECH designs and builds websites, web applications and custom software systems — from the first sketch of an interface to the database and API architecture underneath it.',
      'We build SaaS applications, e-commerce platforms, backend systems and mobile and desktop applications, and we stay after launch: maintenance, iteration and support are part of the craft, not an afterthought.'],
    includes: ['Website & web application development', 'Custom & enterprise software', 'SaaS application development', 'E-commerce development', 'API development & backend systems', 'Database solutions', 'Mobile & desktop applications', 'Software maintenance & support'],
    audience: 'Founders, businesses and institutions who need software built properly — and kept running.',
    closing: 'From first commit to production — and every release after.', image: '/images/engineering.jpg' },
  { slug: 'cloud-storage', index: '02', name: 'Cloud & Storage', tag: 'Cloud storage, private storage and backup systems that keep data within reach — and under control.',
    short: 'Cloud and private storage solutions, file storage infrastructure, backup systems, data management, storage gateways, file-sharing platforms and cloud integration.',
    long: ['Data needs a home that is fast, backed up, and under your control. ITURI TECH builds cloud and private storage infrastructure — from file storage systems to storage gateways that connect local and cloud worlds.',
      'We design backup systems and data management practices around one principle: your files should survive hardware, accidents and time.'],
    includes: ['Cloud storage solutions', 'Private storage infrastructure', 'File storage & sharing platforms', 'Backup systems', 'Data management', 'Storage gateway solutions', 'Cloud integration'],
    audience: 'Teams and businesses whose files are too important for consumer drives and scattered folders.',
    closing: 'Your data, stored like it matters — because it does.', image: '/images/cloud-abstract.jpg' },
  { slug: 'hosting', index: '03', name: 'Hosting & Servers', tag: 'Web hosting, VPS and dedicated infrastructure — deployed, monitored and managed.',
    short: 'Web hosting, VPS and dedicated server solutions, private server infrastructure, Linux and Windows server management, deployment, administration, monitoring and managed hosting.',
    long: ['Infrastructure is where software meets reality. ITURI TECH deploys and manages hosting environments — shared web hosting, VPS solutions, dedicated and private servers — across Linux and Windows.',
      'Deployment, administration, monitoring and managed hosting: we keep servers patched, watched and honest, so the software on top of them can be trusted.'],
    includes: ['Web hosting & managed hosting', 'VPS solutions', 'Dedicated & private servers', 'Linux server management', 'Windows Server solutions', 'Server deployment & administration', 'Infrastructure monitoring'],
    audience: 'Anyone whose website or application needs a serious home — and a human who watches it.',
    closing: 'Servers that stay up, so your work stays live.', image: '/images/hero-infrastructure.jpg' },
  { slug: 'email-infrastructure', index: '04', name: 'Email Infrastructure', tag: 'Business email and developer email APIs — on infrastructure we run ourselves.',
    short: 'Business email hosting, custom domain email, SMTP services, transactional email API, delivery infrastructure, mailbox management, webmail and developer integration — powered by ITURI MAIL.',
    long: ['Email is still the backbone of business communication — and the hardest infrastructure to run well. ITURI TECH builds and operates email systems: business mailboxes on your own domain, webmail, and the delivery infrastructure behind them.',
      'Through ITURI MAIL, developers get SMTP services and a transactional email API, so product email — receipts, alerts, notifications — is sent through infrastructure built for delivery.'],
    includes: ['Business email hosting', 'Custom domain email', 'SMTP services', 'Transactional email API', 'Email delivery infrastructure', 'Mailbox & email management', 'Webmail solutions', 'Developer email integration'],
    audience: 'Businesses that want email on their own domain — and developers who need email that arrives.',
    closing: 'Email on your domain, delivered like it should be.', image: '/images/engineering.jpg' },
  { slug: 'ai-solutions', index: '05', name: 'AI & Intelligent Systems', tag: 'AI applications, agents and automation — practical intelligence, integrated into real work.',
    short: 'AI applications, AI agents, AI integrations, local AI infrastructure, custom AI solutions, automation systems and AI-powered productivity tools.',
    long: ['ITURI TECH builds intelligent systems that do useful work: AI applications and agents, integrations that bring AI into existing software, and automation that removes repetitive labour.',
      'We also explore local AI infrastructure — running intelligence close to your data — because the future of AI is not only bigger models, but better-placed ones. Our own platform, QORVYNA AI, is born from this work.'],
    includes: ['AI applications & agents', 'AI integrations for existing software', 'Local AI infrastructure', 'Custom AI solutions', 'Automation systems', 'AI-powered productivity tools'],
    audience: 'Teams who want AI that earns its place in a workflow — not a demo.',
    closing: 'Intelligence, integrated — not bolted on.', image: '/images/ai-systems.jpg' },
  { slug: 'domains', index: '06', name: 'Domains & Internet Services', tag: 'Domain configuration, DNS, SSL and migration — the connective tissue of the web, handled carefully.',
    short: 'Domain management, DNS management, SSL certificates, subdomain management, domain configuration and website migration services.',
    long: ['A domain is an address, an identity and a promise. ITURI TECH manages the internet layer around your presence: DNS configuration, subdomains, SSL certificates and careful website migrations.',
      'We configure and manage domains as part of complete hosting and infrastructure engagements — and we only offer registration or certificate resale where a provider integration is in place.'],
    includes: ['Domain management & configuration', 'DNS management', 'SSL certificate setup', 'Subdomain management', 'Website migration'],
    audience: 'Businesses moving, launching or consolidating their presence on the web.',
    closing: 'The details nobody notices — until they break. We handle them first.', image: '/images/cloud-abstract.jpg' },
  { slug: 'servers', index: '07', name: 'Servers & Infrastructure Engineering', tag: 'Private server infrastructure, deployment pipelines and API infrastructure — engineered as a system.',
    short: 'Private server infrastructure, server deployment and administration, infrastructure monitoring, deployment systems and API infrastructure.',
    long: ['Behind every ITURI TECH product is a server room mindset: infrastructure designed as a system, not a pile of machines. We engineer private server infrastructure, deployment pipelines and API backbones.',
      'This page describes what we build at a architectural level. For security, we never publish private infrastructure details, addresses or configurations.'],
    includes: ['Private server infrastructure', 'Deployment & administration', 'Infrastructure monitoring', 'API infrastructure', 'Storage & backup architecture', 'Email infrastructure engineering'],
    audience: 'Products and platforms that have outgrown improvisation.',
    closing: 'Infrastructure is a craft. We treat it like one.', image: '/images/hero-infrastructure.jpg' },
  { slug: 'game-development', index: '08', name: 'Games & Interactive Technology', tag: 'Game development and interactive applications — worlds built to be entered.',
    short: 'Game development, interactive applications, gaming software, digital entertainment and game-related tools and platforms.',
    long: ['ITURI TECH’s interactive work explores games and interactive applications: software built not just to be used, but to be entered.',
      'From game development to the tools and platforms around gaming, this is the playful edge of the ecosystem — held to the same engineering standard as everything else we ship.'],
    includes: ['Game development', 'Interactive applications', 'Gaming software', 'Digital entertainment', 'Game tools & platforms'],
    audience: 'Creators and studios building interactive experiences.',
    closing: 'Serious engineering, pointed at play.', image: '/images/interactive.jpg' },
]

export const ECOSYSTEM = [
  { name: 'Software & Development', desc: 'Websites, applications, SaaS platforms and custom software — the surface of everything we build.', image: '/images/engineering.jpg', slug: 'software-development' },
  { name: 'Cloud & Storage', desc: 'Private and cloud storage, backup systems and data infrastructure that keeps files alive.', image: '/images/cloud-abstract.jpg', slug: 'cloud-storage' },
  { name: 'Servers & Hosting', desc: 'Hosting, VPS, dedicated and private servers — deployed, monitored and managed end to end.', image: '/images/hero-infrastructure.jpg', slug: 'hosting' },
  { name: 'Domains & Internet', desc: 'DNS, SSL, subdomains and migration — the connective tissue of an online presence.', image: '/images/cloud-abstract.jpg', slug: 'domains' },
  { name: 'Email Infrastructure', desc: 'ITURI MAIL — business email, webmail and developer email APIs on our own infrastructure.', image: '/images/engineering.jpg', slug: 'email-infrastructure' },
  { name: 'AI & Automation', desc: 'AI agents, integrations and intelligent systems that do useful work inside real workflows.', image: '/images/ai-systems.jpg', slug: 'ai-solutions' },
  { name: 'Digital Products', desc: 'Proprietary software — developer tools, productivity, education, business and utility platforms.', image: '/images/vision-horizon.jpg', slug: 'software-development' },
  { name: 'Games & Interactive', desc: 'Game development and interactive technology — worlds built to be entered, not just used.', image: '/images/interactive.jpg', slug: 'game-development' },
]

export const FOUNDER = {
  name: 'Md Moshiur Rahman Mohi',
  role: 'Founder of ITURI TECH',
  bio: 'An aspiring technology entrepreneur and software developer passionate about building useful digital products, exploring emerging technologies, and creating solutions across software, AI, and digital infrastructure.',
  interests: ['Software Development', 'Artificial Intelligence', 'Digital Infrastructure', 'Cloud & Email Systems', 'Product Design'],
  // Portrait: the founder's own uploaded photograph (unaltered).
  portrait: '/images/founder.jpg',
  quote: 'Technology should be useful first — and beautiful in how honestly it works.',
}

export const POSTS = [
  { slug: 'building-ituri-mail', title: 'Why we are building our own email infrastructure', date: '2026', excerpt: 'Email is the backbone of business — and the hardest system to run well. Notes on building ITURI MAIL from the server up.' },
  { slug: 'local-ai-infrastructure', title: 'Local AI: intelligence that lives close to your data', date: '2026', excerpt: 'The future of AI is not only bigger models, but better-placed ones. What we are exploring with QORVYNA AI.' },
  { slug: 'technology-beyond-boundaries', title: 'Technology Beyond Boundaries — what the tagline commits us to', date: '2026', excerpt: 'One ecosystem across software, cloud, hosting, email and AI. Why ITURI TECH refuses to be a single-product company.' },
]

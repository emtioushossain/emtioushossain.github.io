// Single source of site content. Every fact here must trace back to
// base_resume/ATS_Emtious_Md_Sazzad_Hossain_Resume.pdf — do not invent.

export const profile = {
  name: 'Emtious Md. Sazzad Hossain',
  shortName: 'Emtious Hossain',
  initials: 'EH',
  headline: 'Product Manager for AI and analytics SaaS',
  credentials: ['CSPO', 'CSM', 'PMP'],
  roleLine: 'Agile Project Manager at Streams Tech Ltd., client IQVIA',
  location: 'Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  tzLabel: 'GMT+6',
  email: 'emtious@gmail.com',
  phone: '+880 1911 200554',
  phoneHref: 'tel:+8801911200554',
  linkedin: 'https://www.linkedin.com/in/emshossain',
  linkedinLabel: 'linkedin.com/in/emshossain',
  github: 'https://github.com/emtioushossain',
  githubLabel: 'github.com/emtioushossain',
  resumePdf: '/resume.pdf',

  intro:
    'I lead AI, data and analytics products for IQVIA and its global life sciences clients. Nine years in, I moved from writing the code as a full-stack engineer to owning the roadmap.',

  summary:
    'Product Manager and Agile Project Manager with 9+ years of experience in SaaS product development, moving from full-stack software engineer to leading AI, data and analytics products for IQVIA and its global life sciences clients. I translate voice of the customer and user research into product strategy, product roadmaps, PRDs, user stories and a prioritized product backlog, then deliver with Engineering, UX/UI design and Data/Analytics teams using Agile and Scrum. I use KPIs, OKRs, A/B testing, adoption metrics and product health signals for data-driven decisions.',

  summaryExtra:
    'Skilled in stakeholder management, cross-functional leadership and influence without direct authority; trained in go-to-market (GTM) strategy and B2C eCommerce product catalog concepts.',

  focus: [
    {
      title: 'AI products people can trust',
      text: 'AI analytics, AI assistants and agentic workflows, with answers grounded in trusted sources and agents used only where steps and human review points are clear.',
    },
    {
      title: 'Discovery before delivery',
      text: 'Voice of the customer and user research turned into strategy, roadmaps, PRDs, user stories and acceptance criteria.',
    },
    {
      title: 'Backlogs that ship',
      text: 'Prioritizing high-impact features against customer requests, technical debt and new investments, with sprint readiness checks.',
    },
    {
      title: 'Decisions from data',
      text: 'KPIs, OKRs, A/B testing, adoption metrics and product health signals.',
    },
    {
      title: 'Leading across functions',
      text: 'Engineering, UX/UI and data teams aligned on user needs, with tradeoffs, risks and release plans presented to senior leadership.',
    },
  ],
};

export type Role = {
  id: string;
  title: string;
  stage: string; // short label for the roadmap
  company: string;
  client?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  bullets: string[]; // **text** marks a metric to bold
  tags: string[];
};

export const roles: Role[] = [
  {
    id: 'streams',
    title: 'Agile Project Manager',
    stage: 'Product leadership',
    company: 'Streams Tech Ltd.',
    client: 'IQVIA',
    location: 'Dhaka, Bangladesh',
    start: 'Dec 2022',
    end: 'Present',
    current: true,
    bullets: [
      'Lead 9 global Scrum teams (100+ people) building AI, data and analytics SaaS products for IQVIA and its life sciences clients; own the product roadmap and product backlog with engineering, UX/UI and data leads.',
      'Orchestrated Analytics: AI analytics platform giving commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration. Built AI into the reporting workflow, making reports **50%+ faster**.',
      'AI Assistant: helps life sciences teams, clinicians and researchers find and summarize information. Grounded every answer in trusted sources, so users reach reliable information faster.',
      'AI Agent: runs repeatable, multi-step research and operational workflows. Applied agentic AI only where steps and human review points were clear, reducing manual effort and making workflows consistent.',
      'Data Service Product: connects data from multiple sources for life sciences companies, healthcare providers and researchers, with data privacy and data quality checks built in.',
      'Prioritized the product backlog around high-impact features with clear acceptance criteria and sprint readiness checks; increased sprint success to **92%** and delivery efficiency by **30%**.',
      'Introduced TDD/BDD practices and aligned engineering and UX/UI on user needs before development, reducing defects by **35%**; presented tradeoffs, risks and release plans to senior leadership.',
      'FLAT SUIT (non-IQVIA client): property management SaaS platform for rental and commercial buildings; automated routine operations, reducing manual work by **30%+** and improving security.',
    ],
    tags: ['AI products', 'Agentic AI', 'Product roadmap', 'Backlog', 'Scrum', 'TDD/BDD', 'Life sciences'],
  },
  {
    id: 'brac',
    title: 'Technical Project Manager',
    stage: 'Delivery',
    company: 'BRAC NGO (Head Office)',
    location: 'Dhaka, Bangladesh',
    start: 'Nov 2019',
    end: 'Jul 2021',
    bullets: [
      'BMMS (Microfinance Monitoring System): field application used by 500+ monitoring staff to verify loan disbursements and run investigations. Automated the monitoring workflow, improving loan accuracy by **35%**.',
      'Owned end-to-end delivery of 3+ web and mobile applications from discovery to iteration, achieving **94%** on-time delivery and **25%** faster time-to-market.',
      'Led API and ERP integrations that reduced system downtime and operating costs by **20-30%**.',
      'Validated problems through user research and user testing before development; presented tradeoffs and release plans to leadership and mentored 10+ team members.',
    ],
    tags: ['Web & mobile', 'API integration', 'ERP integration', 'User research', 'Mentoring'],
  },
  {
    id: 'mpower',
    title: 'Software Engineer (Full Stack)',
    stage: 'Engineering',
    company: 'mPower Social Enterprises Ltd.',
    location: 'Dhaka, Bangladesh',
    start: 'Nov 2016',
    end: 'Nov 2019',
    bullets: [
      'Health Evaluation System: national survey application that UNICEF and BRAC field teams used in 64 districts to assess beneficiary health and nutrition, improving monitoring by **40%+**.',
      'Built 10+ SaaS web applications for UNICEF, BRAC and UNDP across 64+ sub-districts, including survey platforms with role-based access control (RBAC) and automated real-time data collection.',
      'Optimized dashboards and database queries for faster reporting and ran A/B tests on user-facing workflows with product and analytics teams.',
    ],
    tags: ['Full stack', 'SaaS', 'RBAC', 'Dashboards', 'A/B testing'],
  },
];

export const impact = [
  { value: '9+', unit: 'years', text: 'in SaaS product development, from engineer to product lead' },
  { value: '100+', unit: 'people', text: 'across 9 global Scrum teams building AI, data and analytics products' },
  { value: '50%+', unit: 'faster', text: 'reporting after building AI into the Orchestrated Analytics workflow' },
  { value: '92%', unit: 'sprint success', text: 'after reworking backlog prioritization and sprint readiness checks' },
  { value: '35%', unit: 'fewer defects', text: 'after introducing TDD/BDD and aligning engineering with UX/UI' },
  { value: '10+', unit: 'global clients', text: 'using Orchestrated Analytics for one view of their market' },
];

// Percentage results for the homepage gauges. Each one is a bullet in the PDF.
export const gauges = [
  { pct: 92, value: '92%', label: 'Sprint success', where: 'Streams Tech', text: 'Reworked backlog prioritization around high-impact features, with clear acceptance criteria and sprint readiness checks.' },
  { pct: 50, value: '50%+', label: 'Faster reports', where: 'Orchestrated Analytics', text: 'Built AI into the reporting workflow of an analytics platform used by commercial and medical teams at 10+ global clients.' },
  { pct: 35, value: '35%', label: 'Fewer defects', where: 'Streams Tech', text: 'Introduced TDD/BDD practices and aligned engineering and UX/UI on user needs before development started.' },
  { pct: 94, value: '94%', label: 'On-time delivery', where: 'BRAC', text: 'Owned end-to-end delivery of 3+ web and mobile applications from discovery to iteration, with 25% faster time-to-market.' },
];

// Scale of the work, also from the PDF.
export const counters = [
  { value: '9+', label: 'years in SaaS product development' },
  { value: '100+', label: 'people across 9 global Scrum teams' },
  { value: '500+', label: 'BRAC field staff using BMMS' },
  { value: '64', label: 'districts reached by the national health survey' },
];

export const clients = ['IQVIA', 'UNICEF', 'BRAC', 'UNDP'];

export type Product = {
  name: string;
  kind: string;
  context: string;
  text: string;
  metric?: string;
  categories: string[];
};

export const products: Product[] = [
  {
    name: 'Orchestrated Analytics',
    kind: 'AI analytics platform',
    context: 'Streams Tech, for IQVIA',
    text: 'Gives commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration.',
    metric: 'Reports 50%+ faster with AI in the workflow',
    categories: ['AI', 'Analytics', 'SaaS'],
  },
  {
    name: 'AI Assistant',
    kind: 'Grounded assistant',
    context: 'Streams Tech, for IQVIA',
    text: 'Helps life sciences teams, clinicians and researchers find and summarize information, with every answer grounded in trusted sources.',
    categories: ['AI'],
  },
  {
    name: 'AI Agent',
    kind: 'Agentic workflows',
    context: 'Streams Tech, for IQVIA',
    text: 'Runs repeatable, multi-step research and operational workflows. Agentic AI is used only where steps and human review points are clear.',
    categories: ['AI'],
  },
  {
    name: 'Data Service Product',
    kind: 'Data platform',
    context: 'Streams Tech, for IQVIA',
    text: 'Connects data from multiple sources for life sciences companies, healthcare providers and researchers, with data privacy and data quality checks built in.',
    categories: ['Data', 'Analytics'],
  },
  {
    name: 'FLAT SUIT',
    kind: 'Property management SaaS',
    context: 'Streams Tech, non-IQVIA client',
    text: 'Property management platform for rental and commercial buildings that automates routine operations and improves security.',
    metric: 'Manual work cut by 30%+',
    categories: ['SaaS'],
  },
  {
    name: 'BMMS',
    kind: 'Microfinance Monitoring System',
    context: 'BRAC',
    text: 'Field application used by 500+ monitoring staff to verify loan disbursements and run investigations, with an automated monitoring workflow.',
    metric: 'Loan accuracy up 35%',
    categories: ['Mobile', 'Social impact'],
  },
  {
    name: 'Health Evaluation System',
    kind: 'National survey application',
    context: 'mPower, for UNICEF and BRAC',
    text: 'Used by field teams in 64 districts to assess beneficiary health and nutrition.',
    metric: 'Monitoring improved 40%+',
    categories: ['Data', 'Social impact'],
  },
];

export const productCategories = ['AI', 'Analytics', 'Data', 'SaaS', 'Mobile', 'Social impact'];

export const skillGroups = [
  {
    name: 'Product management',
    note: 'From discovery to launch and adoption.',
    items: ['Product Strategy', 'Product Roadmap', 'Product Discovery', 'User Research', 'Voice of the Customer', 'PRDs', 'User Stories', 'Acceptance Criteria', 'Backlog Prioritization', 'Product Lifecycle Management', 'Go-to-Market (GTM)', 'Product Launch', 'Adoption and Retention', 'KPIs', 'OKRs', 'A/B Testing', 'Data-Driven Decision Making', 'Product Health Monitoring'],
  },
  {
    name: 'AI and data',
    note: 'The products I lead today.',
    items: ['AI Products', 'AI Assistants', 'Agentic AI Workflows', 'Data Analytics', 'Dashboards', 'Data Pipelines', 'Data Quality', 'Data Privacy', 'Google Analytics', 'Power BI', 'SQL'],
  },
  {
    name: 'Delivery and leadership',
    note: 'How the work gets shipped.',
    items: ['Agile', 'Scrum', 'Sprint Planning', 'Release Management', 'Risk Management', 'Stakeholder Management', 'Cross-Functional Leadership', 'Team Leadership', 'Mentoring', 'Executive Communication', 'TDD/BDD', 'Quality Assurance'],
  },
  {
    name: 'Tools',
    note: 'Where the team works.',
    items: ['Jira', 'Confluence', 'Notion', 'Trello', 'ClickUp', 'Figma', 'Miro', 'Slack', 'Microsoft Teams', 'Git', 'GitHub'],
  },
  {
    name: 'Technical',
    note: 'From my years as a full-stack engineer.',
    items: ['Python', 'Django', 'Java', 'JavaScript', 'Flutter', 'REST APIs', 'MySQL', 'PostgreSQL', 'MongoDB', 'API Integration', 'ERP Integration', 'SaaS Web and Mobile Applications'],
  },
];

export const education = {
  degree: 'Bachelor of Science (B.Sc.) in Computer Science and Engineering',
  school: 'Khulna University of Engineering and Technology (KUET)',
  location: 'Bangladesh',
  years: '2012 - 2016',
};

export const certifications = [
  { name: 'Certified Scrum Product Owner (CSPO)', issuer: 'Scrum Alliance', year: '2025' },
  { name: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', year: '2025' },
  { name: 'Project Management Professional (PMP)', issuer: 'Project Management Institute (PMI)', year: '2025' },
  { name: 'Product Management Career Bootcamp', issuer: 'Human Development Network Bangladesh (HDNB)', year: '2026' },
  { name: 'Digital Product Management', issuer: 'Ostad', year: '2025' },
  { name: 'Advanced Certificate for Management Professionals (ACMP)', issuer: 'Institute of Business Administration (IBA), University of Dhaka', year: '2023' },
  { name: 'Responsive Website Design and Development', issuer: 'Coders Trust Bangladesh', year: '2018' },
];

export const leadership = [
  { role: 'President', org: 'Dream Blood Donation Society, KUET', years: '2013 - 2016' },
  { role: 'President', org: 'KUET Theater and Poetry Club', years: '2015 - 2016' },
  { role: 'General Secretary', org: 'KUET Debating Society', years: '2015 - 2016' },
  { role: 'Volunteer and Organizer', org: 'NHSPC, KUET', years: '2015' },
  { role: 'Contributor', org: 'BitToByte and SGIPC Programming Communities', years: '2012 - 2015' },
];

// Questions the site's AI assistant answers straight from the résumé, without calling the model.
// `suggest` shows the question as a chip in the hero and in an empty chat.
export const askTopics: { q: string; a: string; suggest?: boolean }[] = [
  { q: 'What does Emtious work on for IQVIA?', suggest: true, a: 'At Streams Tech, Emtious leads 9 global Scrum teams (100+ people) building AI, data and analytics SaaS products for IQVIA and its life sciences clients. They include Orchestrated Analytics, an AI Assistant, an AI Agent and a Data Service Product.' },
  { q: 'Tell me about Orchestrated Analytics', suggest: true, a: 'Orchestrated Analytics is an AI analytics platform that gives commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration. Emtious built AI into the reporting workflow, making reports 50%+ faster.' },
  { q: 'How did Emtious go from engineer to product leader?', suggest: true, a: 'In three steps:\n\n• Nov 2016 to Nov 2019: full-stack software engineer at mPower\n• Nov 2019 to Jul 2021: Technical Project Manager at BRAC, owning delivery of 3+ web and mobile applications\n• Dec 2022 to now: Agile Project Manager at Streams Tech, client IQVIA, owning the product roadmap and backlog' },
  { q: 'How can I get in touch with Emtious?', suggest: true, a: `Email is the fastest way: ${profile.email}\n\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedinLabel}\n\nEmtious is based in ${profile.location} (${profile.tzLabel}).` },
  { q: "What results has Emtious's work delivered?", a: 'At Streams Tech: sprint success up to 92%, delivery efficiency up 30%, defects down 35%, and reports 50%+ faster on Orchestrated Analytics.\n\nAt BRAC: 94% on-time delivery, 25% faster time-to-market, and loan accuracy up 35% with BMMS.' },
  { q: 'Which products has Emtious helped build?', a: products.map((p) => `• ${p.name}: ${p.kind} (${p.context})`).join('\n') },
  { q: 'What kind of products does Emtious lead?', a: 'AI, data and analytics SaaS products: AI analytics, AI assistants and agentic workflows. Answers are grounded in trusted sources, and agents are used only where steps and human review points are clear.' },
  { q: "What are Emtious's main skills?", a: skillGroups.map((g) => `• ${g.name}: ${g.items.slice(0, 6).join(', ')}`).join('\n') },
  { q: 'What did Emtious study?', a: `${education.degree} at ${education.school}, ${education.years}.` },
  { q: 'Which certifications does Emtious hold?', a: certifications.map((c) => `• ${c.name}, ${c.issuer}, ${c.year}`).join('\n') },
  { q: 'What has Emtious led as a volunteer?', a: leadership.map((l) => `• ${l.role}, ${l.org} (${l.years})`).join('\n') },
];

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/experience/', label: 'Experience' },
  { href: '/projects/', label: 'Products' },
  { href: '/skills/', label: 'Skills' },
  { href: '/resume/', label: 'Résumé' },
];

/** Render **bold** markers as <strong>. Input is trusted, from this file. */
export function md(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

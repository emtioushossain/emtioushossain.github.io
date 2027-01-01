// Single source of the site and of the résumé PDF (`corepack pnpm resume` rebuilds it).
// Every fact here comes from Emtious — do not invent.

export const profile = {
  name: 'Emtious Md. Sazzad Hossain',
  shortName: 'Emtious Hossain',
  initials: 'EH',
  // The formal job title, then the two fields Emtious works in and is looking for roles in.
  headline: 'Senior Project Manager | Product Management and Business Analysis',
  focusAreas: ['Product Strategy', 'Roadmap Ownership', 'User Research', 'Requirements and User Stories', 'Agile Delivery', 'Data-Driven Growth', 'Cross-Functional Leadership'],
  credentials: ['CSPO', 'CSM', 'PMP'],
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
  // Roles Emtious is looking for. Given by Emtious directly; not in the résumé PDF.
  // Formal title, shown beside the headline so the two are never confused.
  currentRole: 'Senior Project Manager, Streams Tech (client IQVIA)',
  openTo: ['Product Manager', 'Associate Product Manager', 'Business Analyst'],
  // Also from Emtious directly. Relocation, visa and salary are not stated.
  workMode: 'Remote work',
  noticePeriod: '1 month',

  intro:
    'I work on AI, data and analytics products for IQVIA and its life sciences clients. I own the roadmap and backlog together with engineering, UX/UI and data leads, and lead the 9 Scrum teams that build them. I started as a full-stack engineer.',

  summary:
    'Senior Project Manager working across product management and business analysis, with 9+ years of experience in SaaS product development. I moved from full-stack software engineer to leading AI, data and analytics products for IQVIA and its global life sciences clients. I translate voice of the customer and user research into product strategy, product roadmaps, PRDs, user stories and a prioritized product backlog, then deliver with Engineering, UX/UI design and Data/Analytics teams using Agile and Scrum. I use KPIs, OKRs, A/B testing, adoption metrics and product health signals for data-driven decisions.',

  summaryExtra:
    'Skilled in stakeholder management, cross-functional leadership and influence without direct authority; trained in go-to-market (GTM) strategy and B2C eCommerce product catalog concepts.',

  // The summary as printed on the résumé (PDF and /resume/).
  resumeSummary:
    'Senior Project Manager with 9+ years of experience in SaaS product development, working across product management and business analysis and seeking a Product Manager or Business Analyst role. Moved from full-stack software engineer to leading AI, data and analytics products for IQVIA and its global life sciences clients. Translates voice of the customer and user research into product strategy, product roadmaps, product requirements documents (PRDs), user stories and a prioritized product backlog, then delivers with Engineering, UX/UI design and Data/Analytics teams using Agile and Scrum. Uses KPIs, OKRs, A/B testing, adoption metrics and product health signals for data-driven decisions. Skilled in stakeholder management, cross-functional leadership and influence without direct authority; trained in go-to-market (GTM) strategy and B2C eCommerce product catalog concepts.',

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

// What Emtious brings to a team, in three lines. Shown on the homepage.
export const strengths = [
  { title: 'Turn needs into a clear backlog', text: 'I turn user research and voice of the customer into strategy, PRDs and a backlog that balances customer requests, technical debt and new investments.' },
  { title: 'Build AI with care', text: 'Assistant answers are grounded in trusted sources. Agents run only where the steps and human review points are clear.' },
  { title: 'Get it shipped', text: 'Clear acceptance criteria, sprint readiness checks and TDD/BDD, with tradeoffs and risks shown to senior leadership.' },
];

// The four scale figures on the homepage dashboard. Its charts are drawn from gaugeGroups.
export const headlineNumbers = [
  { value: '9+', label: 'Years', where: 'in SaaS product development' },
  { value: '100+', label: 'People', where: 'in the 9 global Scrum teams I lead' },
  { value: '10+', label: 'Global clients', where: 'on one AI analytics platform' },
  { value: '500+', label: 'Field users', where: 'of the BMMS loan monitoring app at BRAC' },
];

// Product principles, each taken from the wording of a résumé bullet.
export const principles = [
  { title: 'Ground every AI answer', text: 'The AI Assistant answers only from trusted sources, so users reach reliable information faster.', where: 'AI Assistant' },
  { title: 'Agents only where review is clear', text: 'Agentic AI is applied only where the steps and the human review points are clear.', where: 'AI Agent' },
  { title: 'Validate before building', text: 'Problems are checked through user research and user testing before development starts.', where: 'BRAC' },
  { title: 'Trade off in the open', text: 'The backlog balances customer requests, technical debt and new investments, and leadership sees the tradeoffs, risks and release plans.', where: 'Streams Tech' },
];

// The two halves of the job. Every line and number is from the résumé.
export const disciplines = [
  {
    id: 'product',
    name: 'Product management',
    lede: 'Working out what to build, for whom, and how to tell if it worked.',
    items: [
      'Own the product roadmap and product backlog with engineering, UX/UI and data leads',
      'Turn voice of the customer and user research into strategy, PRDs, user stories and acceptance criteria',
      'Prioritize high-impact features against customer requests, technical debt and new investments',
      'Measure with KPIs, OKRs, A/B testing, adoption metrics and product health signals',
      'Build AI in with care: grounded answers, and agents only where human review points are clear',
    ],
    proof: [
      { value: '50%+', label: 'faster reports, Orchestrated Analytics' },
      { value: '10+', label: 'global clients on one AI analytics platform' },
    ],
    creds: ['CSPO', 'Digital Product Management', 'PM Career Bootcamp'],
  },
  {
    id: 'project',
    name: 'Project and delivery management',
    lede: 'Getting it shipped on time, at quality, across many teams.',
    items: [
      'Lead 9 global Scrum teams (100+ people) across AI, data and analytics products',
      'Run sprint readiness checks, release plans and risk management',
      'Introduce TDD/BDD and align engineering and UX/UI before development',
      'Present tradeoffs, risks and release plans to senior leadership',
      'Stakeholder management and influence without direct authority',
    ],
    proof: [
      { value: '92%', label: 'sprint success across 9 Scrum teams' },
      { value: '94%', label: 'on-time delivery of 3+ apps at BRAC' },
    ],
    creds: ['PMP', 'CSM', 'ACMP (IBA, DU)'],
  },
];

// Discover → Define → Deliver → Measure, each step backed by one résumé bullet.
export const productLoop = [
  {
    step: 'Discover',
    terms: ['User research', 'Voice of the customer', 'User testing', 'Product discovery'],
    proof: 'Validated problems through user research and user testing before development.',
    where: 'BRAC',
  },
  {
    step: 'Define',
    terms: ['Product strategy', 'Roadmap', 'PRDs', 'User stories', 'Acceptance criteria'],
    proof: 'Prioritized the backlog around high-impact features with clear acceptance criteria and sprint readiness checks.',
    where: 'Streams Tech',
  },
  {
    step: 'Deliver',
    terms: ['Scrum', 'Sprint planning', 'Release management', 'Risk management', 'TDD/BDD'],
    proof: 'Sprint success up to 92%, delivery efficiency up 30% and defects down 35%.',
    where: 'Streams Tech',
  },
  {
    step: 'Measure',
    terms: ['KPIs', 'OKRs', 'A/B testing', 'Adoption and retention', 'Product health'],
    proof: 'Ran A/B tests on user-facing workflows with product and analytics teams.',
    where: 'mPower',
  },
];

export type Lens = 'product' | 'project' | 'engineering';
export const lenses: { id: Lens; label: string }[] = [
  { id: 'product', label: 'Product' },
  { id: 'project', label: 'Project & delivery' },
  { id: 'engineering', label: 'Engineering' },
];

export type Bullet = {
  t: string; // **text** marks a metric to bold
  lens: Lens[];
  product?: string; // slug, when the bullet is about one product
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
  titles?: { title: string; start: string; end: string }[]; // job titles held in this role, newest first, after a promotion
  scope: string; // one line for the homepage
  bullets: Bullet[];
  tags: string[];
};

/** Every job title held in a role with its own dates, newest first. */
export const titlesOf = (r: Role) => r.titles ?? [{ title: r.title, start: r.start, end: r.end }];

export const roles: Role[] = [
  {
    id: 'streams',
    title: 'Senior Project Manager',
    stage: 'Product and delivery',
    company: 'Streams Tech Ltd.',
    client: 'IQVIA',
    location: 'Dhaka, Bangladesh',
    start: 'Dec 2022',
    end: 'Present',
    current: true,
    titles: [
      { title: 'Senior Project Manager', start: 'Oct 2026', end: 'Present' },
      { title: 'Agile Project Manager', start: 'Dec 2022', end: 'Sep 2026' },
    ],
    scope: 'Own the product roadmap and backlog, and lead the global Scrum teams building AI, data and analytics SaaS products.',
    bullets: [
      { lens: ['product', 'project'], t: 'Lead 9 global Scrum teams (100+ people) building AI, data and analytics SaaS products for IQVIA and its life sciences clients; own the product roadmap and product backlog with engineering, UX/UI and data leads.' },
      { lens: ['product'], product: 'orchestrated-analytics', t: 'Orchestrated Analytics: AI analytics platform giving commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration. Built AI into the reporting workflow, making reports **50%+ faster**.' },
      { lens: ['product'], product: 'ai-assistant', t: 'AI Assistant: helps life sciences teams, clinicians and researchers find and summarize information. Grounded every answer in trusted sources, so users reach reliable information faster.' },
      { lens: ['product'], product: 'ai-agent', t: 'AI Agent: runs repeatable, multi-step research and operational workflows. Applied agentic AI only where steps and human review points were clear, reducing manual effort and making workflows consistent.' },
      { lens: ['product'], product: 'data-service', t: 'Data Service Product: connects data from multiple sources for life sciences companies, healthcare providers and researchers, with data privacy and data quality checks built in for analysis, planning and patient-focused decisions.' },
      { lens: ['product'], t: 'Translate voice of the customer and user research into PRDs, user stories and acceptance criteria that engineering, UX/UI and data teams build from.' },
      { lens: ['product', 'project'], t: 'Prioritized the product backlog around high-impact features with clear acceptance criteria and sprint readiness checks, balancing customer requests, technical debt and new investments; increased sprint success to **92%** and delivery efficiency by **30%**.' },
      { lens: ['project', 'engineering'], t: 'Introduced TDD/BDD practices and aligned engineering and UX/UI on user needs before development, reducing defects by **35%**; presented tradeoffs, risks and release plans to senior leadership.' },
      { lens: ['product'], product: 'flat-suit', t: 'FLAT SUIT (non-IQVIA client): property management SaaS platform for rental and commercial buildings; automated routine operations, reducing manual work by **30%+** and improving security.' },
    ],
    tags: ['AI products', 'Product roadmap', 'Backlog', 'Agentic AI', 'Scrum', 'TDD/BDD', 'Life sciences'],
  },
  {
    id: 'brac',
    title: 'Technical Project Manager',
    stage: 'Project delivery',
    company: 'BRAC NGO (Head Office)',
    location: 'Dhaka, Bangladesh',
    start: 'Nov 2019',
    end: 'Jul 2021',
    scope: 'Owned web and mobile applications end to end, from discovery to iteration, with user research and testing before development.',
    bullets: [
      { lens: ['product'], product: 'bmms', t: 'BMMS (Microfinance Monitoring System): loan audit and monitoring application used by 500+ monitoring staff to verify loan disbursements and run investigations. Automated the monitoring workflow and brought loan, default and complaint monitoring into one place, reducing manual audit work and improving loan accuracy by **35%**.' },
      { lens: ['product', 'project'], product: 'incentive-management', t: 'Incentive Management: staff incentive system for a microfinance network of 500+ branches. Contributed to standard incentive rules and automated calculation, reducing manual processing and incentive disputes.' },
      { lens: ['project', 'product'], t: 'Owned end-to-end delivery of 3+ web and mobile applications from discovery to iteration, achieving **94%** on-time delivery and **25%** faster time-to-market.' },
      { lens: ['project', 'engineering'], t: 'Led API and ERP integrations that reduced system downtime and operating costs by **20-30%**.' },
      { lens: ['product', 'project'], t: 'Validated problems through user research and user testing before development; presented tradeoffs and release plans to leadership and mentored 10+ team members.' },
    ],
    tags: ['User research', 'Microfinance', 'Web & mobile', 'API integration', 'ERP integration', 'Mentoring'],
  },
  {
    id: 'mpower',
    title: 'Software Engineer (Full Stack)',
    stage: 'Engineering',
    company: 'mPower Social Enterprises Ltd.',
    location: 'Dhaka, Bangladesh',
    start: 'Nov 2016',
    end: 'Nov 2019',
    scope: 'Built SaaS web applications for UNICEF, BRAC and UNDP, and ran A/B tests with product and analytics teams.',
    bullets: [
      { lens: ['engineering', 'product'], product: 'health-evaluation-system', t: 'Health Evaluation System: national survey application that UNICEF and BRAC field teams used in 64 districts to assess beneficiary health and nutrition, improving monitoring by **40%+**.' },
      { lens: ['engineering'], t: 'Built 10+ SaaS web applications for UNICEF, BRAC and UNDP across 64+ sub-districts, including survey platforms with role-based access control (RBAC) and automated real-time data collection.' },
      { lens: ['engineering', 'product'], t: 'Optimized dashboards and database queries for faster reporting and ran A/B tests on user-facing workflows with product and analytics teams.' },
    ],
    tags: ['Full stack', 'SaaS', 'RBAC', 'Dashboards', 'A/B testing'],
  },
];

export const impact = [
  { value: '9+', unit: 'years', text: 'in SaaS product development, from engineering to product and delivery' },
  { value: '100+', unit: 'people', text: 'across 9 global Scrum teams building AI, data and analytics products' },
  { value: '50%+', unit: 'faster', text: 'reporting after building AI into the Orchestrated Analytics workflow' },
  { value: '92%', unit: 'sprint success', text: 'with a prioritized backlog, clear acceptance criteria and sprint readiness checks' },
  { value: '30%', unit: 'delivery efficiency', text: 'gained alongside the 92% sprint success at Streams Tech' },
  { value: '35%', unit: 'fewer defects', text: 'after introducing TDD/BDD and aligning engineering with UX/UI' },
  { value: '10+', unit: 'global clients', text: 'using Orchestrated Analytics for one view of their market' },
  { value: '94%', unit: 'on-time delivery', text: 'for 3+ web and mobile applications at BRAC, with 25% faster time-to-market' },
  { value: '20-30%', unit: 'lower downtime and costs', text: 'from API and ERP integrations at BRAC' },
];

// Percentage results for the homepage dashboard, in two groups. Each one is a bullet in the PDF.
export type Gauge = { pct: number; lo?: number; value: string; label: string; where: string; text: string; kind?: 'rate' };
export const gaugeGroups: { id: string; name: string; items: Gauge[] }[] = [
  {
    id: 'product',
    name: 'Product outcomes',
    items: [
      { pct: 50, value: '50%+', label: 'Faster reports', where: 'Orchestrated Analytics', text: 'Built AI into the reporting workflow of an analytics platform used by commercial and medical teams at 10+ global clients.' },
      { pct: 35, value: '35%', label: 'Better loan accuracy', where: 'BMMS, BRAC', text: 'Automated the monitoring workflow of a field application used by 500+ staff to verify loan disbursements and run investigations.' },
      { pct: 40, value: '40%+', label: 'Better monitoring', where: 'Health Evaluation System', text: 'A national survey application that UNICEF and BRAC field teams used in 64 districts to assess beneficiary health and nutrition.' },
      { pct: 30, value: '30%+', label: 'Less manual work', where: 'FLAT SUIT', text: 'Automated routine operations on a property management SaaS platform for rental and commercial buildings, and improved security.' },
    ],
  },
  {
    id: 'delivery',
    name: 'Delivery outcomes',
    items: [
      { pct: 92, kind: 'rate', value: '92%', label: 'Sprint success', where: 'Streams Tech', text: 'Prioritized the backlog around high-impact features, with clear acceptance criteria and sprint readiness checks.' },
      { pct: 94, kind: 'rate', value: '94%', label: 'On-time delivery', where: 'BRAC', text: 'Owned end-to-end delivery of 3+ web and mobile applications, from discovery to iteration.' },
      { pct: 30, value: '30%', label: 'Delivery efficiency', where: 'Streams Tech', text: 'Gained by prioritizing the backlog around high-impact features and balancing customer requests, technical debt and new investments.' },
      { pct: 35, value: '35%', label: 'Fewer defects', where: 'Streams Tech', text: 'Introduced TDD/BDD practices and aligned engineering and UX/UI on user needs before development started.' },
      { pct: 25, value: '25%', label: 'Faster time-to-market', where: 'BRAC', text: 'Delivered 3+ web and mobile applications from discovery to iteration, with 94% on-time delivery.' },
      { pct: 30, lo: 20, value: '20-30%', label: 'Lower downtime and costs', where: 'BRAC', text: 'Led API and ERP integrations that reduced system downtime and operating costs.' },
    ],
  },
];

// Scale of the work, also from the PDF.
export const counters = [
  { value: '9+', label: 'years in SaaS product development' },
  { value: '100+', label: 'people across 9 global Scrum teams' },
  { value: '10+', label: 'global clients on Orchestrated Analytics' },
  { value: '3+', label: 'web and mobile apps delivered end to end at BRAC' },
  { value: '500+', label: 'BRAC field staff using BMMS' },
  { value: '64', label: 'districts reached by the national health survey' },
  { value: '10+', label: 'SaaS apps for UNICEF, BRAC and UNDP' },
  { value: '10+', label: 'team members mentored at BRAC' },
];

export const clients = ['IQVIA', 'UNICEF', 'BRAC', 'UNDP'];

export type Product = {
  slug: string;
  name: string;
  headline: string; // the case study's title
  kind: string;
  context: string;
  roleId?: string; // the role this product belongs to; none for a personal project
  when?: string; // shown instead of the role's dates
  myRole: string; // what Emtious did, from the role title and bullets
  text: string;
  problem: string;
  users: string;
  decisions: { what: string; why?: string; cost?: string }[]; // `why` only restates what the résumé or Emtious says
  decisionsLabel?: string; // defaults to "Key choices"
  outcome: string;
  improvements?: string[]; // what got better, in words; no figures without a source
  scale?: string; // size of the organization served
  story?: { wrong: string[]; fix: string[]; lesson: string }; // what went wrong, on the page only: the AI assistant must not read it as résumé gaps
  metric?: string;
  result?: { value: string; label: string }; // the metric as one large figure
  categories: string[];
  pm: string[]; // product-management responsibilities shown on the case study
};

export const products: Product[] = [
  {
    slug: 'orchestrated-analytics',
    name: 'Orchestrated Analytics',
    headline: 'One view of the market, with reports 50%+ faster',
    kind: 'AI analytics platform',
    context: 'Streams Tech, for IQVIA',
    roleId: 'streams',
    myRole: 'Owned the product roadmap and backlog with engineering, UX/UI and data leads, as lead of 9 global Scrum teams.',
    text: 'Gives commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration.',
    problem: 'Commercial and medical teams needed one view of market trends, production forecasts, health reporting and doctor collaboration.',
    users: 'Commercial and medical teams at 10+ global life sciences clients of IQVIA.',
    decisions: [
      { what: 'Built AI into the reporting workflow.', why: 'Reports are now 50%+ faster.' },
      { what: 'Brought market trends, production forecasts, health reporting and doctor collaboration into one view.', why: 'Commercial and medical teams needed one view.' },
    ],
    outcome: 'Reports are 50%+ faster.',
    result: { value: '50%+', label: 'faster reports' },
    metric: 'Reports 50%+ faster with AI in the workflow',
    categories: ['AI', 'Analytics', 'SaaS'],
    pm: ['Roadmap & backlog', 'AI product'],
  },
  {
    slug: 'ai-assistant',
    name: 'AI Assistant',
    headline: 'Answers grounded in trusted sources',
    kind: 'Grounded assistant',
    context: 'Streams Tech, for IQVIA',
    roleId: 'streams',
    myRole: 'Owned the product roadmap and backlog with engineering, UX/UI and data leads.',
    text: 'Helps life sciences teams, clinicians and researchers find and summarize information, with every answer grounded in trusted sources.',
    problem: 'Life sciences teams, clinicians and researchers need to find and summarize information they can rely on.',
    users: 'Life sciences teams, clinicians and researchers.',
    decisions: [{ what: 'Grounded every answer in trusted sources.', why: 'Clinicians and researchers need information they can rely on.' }],
    outcome: 'Users reach reliable information faster.',
    categories: ['AI'],
    pm: ['Roadmap & backlog', 'AI product'],
  },
  {
    slug: 'ai-agent',
    name: 'AI Agent',
    headline: 'Agents only where human review is clear',
    kind: 'Agentic workflows',
    context: 'Streams Tech, for IQVIA',
    roleId: 'streams',
    myRole: 'Owned the product roadmap and backlog with engineering, UX/UI and data leads.',
    text: 'Runs repeatable, multi-step research and operational workflows. Agentic AI is used only where steps and human review points are clear.',
    problem: 'Repeatable, multi-step research and operational workflows took manual effort.',
    users: 'Teams running research and operational workflows.',
    decisions: [{ what: 'Applied agentic AI only where the steps and the human review points were clear.', why: 'It cut manual effort and kept workflows consistent.' }],
    outcome: 'Less manual effort, and workflows that run consistently.',
    categories: ['AI'],
    pm: ['Roadmap & backlog', 'AI product'],
  },
  {
    slug: 'data-service',
    name: 'Data Service Product',
    headline: 'Many data sources, with privacy and quality built in',
    kind: 'Data platform',
    context: 'Streams Tech, for IQVIA',
    roleId: 'streams',
    myRole: 'Owned the product roadmap and backlog with engineering, UX/UI and data leads.',
    text: 'Connects data from multiple sources for life sciences companies, healthcare providers and researchers, with data privacy and data quality checks built in.',
    problem: 'Life sciences companies, healthcare providers and researchers need data from multiple sources, connected, before they can use it.',
    users: 'Life sciences companies, healthcare providers and researchers.',
    decisions: [{ what: 'Built data privacy and data quality checks into the product.' }, { what: 'Connected data from multiple sources in one service.' }],
    outcome: 'Connected data ready for analysis, planning and patient-focused decisions.',
    categories: ['Data', 'Analytics'],
    pm: ['Roadmap & backlog', 'Data & integration'],
  },
  {
    slug: 'flat-suit',
    name: 'FLAT SUIT',
    headline: 'Building operations with 30%+ less manual work',
    kind: 'Property management SaaS',
    context: 'Streams Tech, non-IQVIA client',
    roleId: 'streams',
    myRole: 'Project manager for a non-IQVIA client at Streams Tech.',
    text: 'Property management platform for rental and commercial buildings that automates routine operations and improves security.',
    problem: 'Running rental and commercial buildings involves routine operations that take manual work.',
    users: 'Teams running rental and commercial buildings.',
    decisions: [{ what: 'Automated routine operations.' }, { what: 'Improved security.' }],
    outcome: 'Manual work cut by 30%+.',
    result: { value: '30%+', label: 'less manual work' },
    metric: 'Manual work cut by 30%+',
    categories: ['SaaS'],
    pm: ['Delivery'],
  },
  {
    slug: 'bmms',
    name: 'BMMS',
    headline: 'Loan monitoring in the field, with accuracy up 35%',
    kind: 'Microfinance Monitoring System',
    context: 'BRAC',
    roleId: 'brac',
    myRole: 'Technical Project Manager, owning end-to-end delivery from discovery to iteration.',
    text: 'Field application used by 500+ monitoring staff to verify loan disbursements and run investigations, with an automated monitoring workflow.',
    problem: 'Monitoring staff had to verify loan disbursements and run investigations in the field. Checking loans, defaults and complaints by hand across many branches can make irregularities hard to spot.',
    users: '500+ BRAC monitoring staff.',
    decisionsLabel: 'What we built',
    decisions: [
      { what: 'Automated the monitoring workflow.', why: 'Checking by hand across many branches can make irregularities hard to spot.' },
      { what: 'Brought loan, default and complaint monitoring across branches into one place.', why: 'It gives a clearer view of loans across branches and helps resolve complaints.' },
    ],
    outcome: 'Loan accuracy up 35%.',
    improvements: ['Less manual audit work', 'Better detection of loan defaults', 'Clearer view of loans across branches', 'Better complaint resolution', 'More transparent financial oversight'],
    result: { value: '35%', label: 'better loan accuracy' },
    metric: 'Loan accuracy up 35%',
    categories: ['Mobile', 'Finance', 'Social impact'],
    pm: ['Discovery', 'Delivery'],
  },
  {
    // From Emtious directly. No percentages: none are documented.
    slug: 'incentive-management',
    name: 'Incentive Management',
    headline: 'One set of incentive rules across 500+ branches',
    kind: 'Staff incentive system',
    context: 'BRAC microfinance',
    roleId: 'brac',
    myRole: 'Technical Project Manager, contributing to the development and delivery of the system.',
    text: 'Standardizes incentive rules and automates incentive calculation for microfinance staff across a network of 500+ branches.',
    problem: 'Staff incentives depended on many activities, performance measures, calculation rules and branch-level data. Manual calculation and inconsistent rules can cause delays, errors and disputes.',
    users: 'Microfinance staff and branch teams at BRAC.',
    scale: '500+ branches, in a microfinance operation serving 7 million customers.',
    decisionsLabel: 'What we built',
    decisions: [{ what: 'Standard incentive rules for every branch.' }, { what: 'An automated calculation workflow in place of manual calculation.' }, { what: 'A clearer view of staff performance.' }],
    outcome: 'Faster incentive processing, with fewer disputes.',
    improvements: ['Less manual calculation', 'More accurate incentive calculations', 'Fewer incentive disputes', 'Better visibility of staff performance', 'The same rules in every branch'],
    categories: ['Finance'],
    pm: ['Delivery'],
  },
  {
    slug: 'health-evaluation-system',
    name: 'Health Evaluation System',
    headline: 'A national health survey across 64 districts',
    kind: 'National survey application',
    context: 'mPower, for UNICEF and BRAC',
    roleId: 'mpower',
    myRole: 'Full-stack software engineer.',
    text: 'Used by field teams in 64 districts to assess beneficiary health and nutrition.',
    problem: 'UNICEF and BRAC needed to assess beneficiary health and nutrition across the country.',
    users: 'UNICEF and BRAC field teams in 64 districts.',
    decisionsLabel: 'What I built',
    decisions: [{ what: 'A national survey application for field teams.' }],
    outcome: 'Monitoring improved 40%+.',
    result: { value: '40%+', label: 'better monitoring' },
    metric: 'Monitoring improved 40%+',
    categories: ['Data', 'Social impact'],
    pm: ['Engineering'],
  },
  {
    // Traces to this repository's code and history, not to the résumé PDF.
    slug: 'portfolio-assistant',
    name: 'Portfolio AI assistant',
    headline: 'My own AI missed skills that are on my résumé',
    kind: 'Résumé chatbot',
    context: 'Personal project',
    when: 'December 2026',
    myRole: 'Personal project, built with an AI coding tool.',
    text: 'Answers visitors\' questions on this site and compares the résumé with a job description.',
    problem: 'Recruiters have little time, and a wrong answer about a candidate is worse than no answer: the reader may never mention it.',
    users: 'Recruiters and hiring managers visiting this site.',
    decisions: [
      { what: 'Answer only from the facts on this site.', why: 'If something is missing, the assistant says so and suggests an email.', cost: "It can't answer fair questions, such as salary or relocation." },
      { what: 'Give common questions a prepared answer.', why: 'They are instant and always the same.', cost: 'They are less conversational.' },
      { what: 'Give no score and no hiring advice in the role check.', why: 'It lists matches, partial matches and gaps, and leaves the judgement to the recruiter.', cost: 'There is no quick number to look at.' },
      { what: 'Work out time in each role with code, not the AI model.', why: 'The model got date arithmetic wrong.', cost: 'It is one more piece to maintain.' },
    ],
    story: {
      wrong: [
        'A test job description asked for SQL, Power BI and Jira. Three times out of three, the role check said they were not shown in my résumé. All three were there.',
        "The AI model wasn't the cause. The facts file had grown to 21,694 characters, but the system kept only the first 20,000. Most of my skills were in the part that was cut, and nothing gave a warning. An AI-assisted review of the site found it.",
      ],
      fix: [
        'Raised the limit and moved skills near the top of the file.',
        'Added a check that stops the site from publishing if the file outgrows the limit.',
        'Wrote a set of test questions with known answers to run against the live assistant. They cover listed skills, real gaps, and questions it should decline.',
      ],
      lesson: '"It only uses trusted sources" is not enough. You also have to check that the sources arrive complete.',
    },
    outcome: 'It now finds the skills it had missed.',
    categories: ['AI'],
    pm: ['AI product', 'Testing AI answers', 'Tradeoffs'],
  },
];

// The full case studies, in this order, shown large on the homepage. Reviewers want 3 to 4;
// every other product gets a short page.
export const featuredProducts = ['orchestrated-analytics', 'ai-assistant', 'bmms', 'portfolio-assistant'];
export const caseStudies = featuredProducts.map((s) => {
  const p = products.find((x) => x.slug === s);
  if (!p) throw new Error(`featuredProducts: unknown product "${s}"`);
  return p;
});
export const otherProducts = products.filter((p) => !featuredProducts.includes(p.slug));

export const productCategories = ['AI', 'Analytics', 'Data', 'SaaS', 'Finance', 'Mobile', 'Social impact'];

export const skillGroups = [
  {
    name: 'Product management and business analysis',
    note: 'From discovery and requirements to launch and adoption.',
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

// Where a skill shows up in the résumé bullets. Keys are skill names from skillGroups;
// values are product slugs or role ids. Only skills a bullet backs are listed.
export const skillEvidence: Record<string, string[]> = {
  'Product Roadmap': ['streams', 'orchestrated-analytics', 'ai-assistant', 'ai-agent', 'data-service'],
  'Product Discovery': ['brac', 'bmms'],
  'User Research': ['streams', 'brac', 'bmms'],
  'Voice of the Customer': ['streams'],
  'PRDs': ['streams'],
  'User Stories': ['streams'],
  'Acceptance Criteria': ['streams'],
  'Backlog Prioritization': ['streams'],
  'Product Lifecycle Management': ['brac'],
  'A/B Testing': ['mpower'],
  'AI Products': ['orchestrated-analytics', 'ai-assistant', 'ai-agent'],
  'AI Assistants': ['ai-assistant'],
  'Agentic AI Workflows': ['ai-agent'],
  'Data Analytics': ['orchestrated-analytics', 'data-service'],
  'Dashboards': ['mpower'],
  'Data Pipelines': ['data-service'],
  'Data Quality': ['data-service'],
  'Data Privacy': ['data-service'],
  'Agile': ['streams'],
  'Scrum': ['streams'],
  'Sprint Planning': ['streams'],
  'Release Management': ['streams', 'brac'],
  'Risk Management': ['streams'],
  'Stakeholder Management': ['streams', 'brac'],
  'Cross-Functional Leadership': ['streams'],
  'Team Leadership': ['streams'],
  'Mentoring': ['brac'],
  'Executive Communication': ['streams', 'brac'],
  'TDD/BDD': ['streams'],
  'Quality Assurance': ['streams'],
  'API Integration': ['brac'],
  'ERP Integration': ['brac'],
  'SaaS Web and Mobile Applications': ['mpower', 'brac', 'flat-suit'],
};

/** Name and link for a product slug or role id used in skillEvidence. */
export function evidenceLink(id: string): { label: string; href: string } {
  const p = products.find((x) => x.slug === id);
  if (p) return { label: p.name, href: `/projects/${p.slug}/` };
  const r = roles.find((x) => x.id === id);
  if (r) return { label: `${r.title}, ${r.company.replace(' (Head Office)', '')}`, href: `/experience/#${r.id}` };
  throw new Error(`Unknown evidence id: ${id}`);
}

export const education = {
  degree: 'Bachelor of Science (B.Sc.) in Computer Science and Engineering',
  school: 'Khulna University of Engineering and Technology (KUET)',
  location: 'Bangladesh',
  years: '2012 - 2016',
};

export const certGroups = ['Product', 'Project and Agile', 'Management and other'] as const;
// `short` marks the core credentials, featured on the homepage.
export const certifications: { name: string; issuer: string; year: string; group: (typeof certGroups)[number]; short?: string; lens?: string; practice?: string }[] = [
  { name: 'Certified Scrum Product Owner (CSPO)', short: 'CSPO', lens: 'Product ownership', issuer: 'Scrum Alliance', year: '2025', group: 'Product' },
  { name: 'Product Management Career Bootcamp', issuer: 'Human Development Network Bangladesh (HDNB)', year: '2026', group: 'Product' },
  { name: 'Digital Product Management', issuer: 'Ostad', year: '2025', group: 'Product' },
  { name: 'Project Management Professional (PMP)', short: 'PMP', lens: 'Project management', issuer: 'Project Management Institute (PMI)', year: '2025', group: 'Project and Agile' },
  { name: 'Certified ScrumMaster (CSM)', short: 'CSM', lens: 'Agile delivery', issuer: 'Scrum Alliance', year: '2025', group: 'Project and Agile' },
  { name: 'Advanced Certificate for Management Professionals (ACMP)', issuer: 'Institute of Business Administration (IBA), University of Dhaka', year: '2023', group: 'Management and other' },
  { name: 'Responsive Website Design and Development', issuer: 'Coders Trust Bangladesh', year: '2018', group: 'Management and other' },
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
  { q: 'Is Emtious a product manager or a project manager?', suggest: true, a: 'By title, a project manager: Senior Project Manager at Streams Tech (client IQVIA) since Oct 2026, and Agile Project Manager there before that. The work covers both.\n\nProduct side: owning the product roadmap and backlog with engineering, UX/UI and data leads, plus PRDs, user stories, user research and KPIs.\nDelivery side: leading 9 global Scrum teams (100+ people), sprint planning, releases and risk.\n\nEmtious is now looking for Product Manager and Business Analyst roles and holds the CSPO, CSM and PMP.' },
  { q: 'What roles is Emtious open to?', suggest: true, a: `${profile.openTo.slice(0, -1).join(', ')} and ${profile.openTo.at(-1)} roles.\n\nFor product roles: Emtious owns the product roadmap and backlog for AI, data and analytics products at Streams Tech (client IQVIA), and holds the CSPO.\nFor business analysis: PRDs, user stories, acceptance criteria and user research, plus data analytics, dashboards, SQL and Power BI.\n\nThe fastest way to talk is email: ${profile.email}` },
  { q: 'Is Emtious open to remote work, and what is the notice period?', a: `Yes, Emtious is open to remote work. The notice period is ${profile.noticePeriod}.\n\nEmtious is based in ${profile.location} (${profile.tzLabel}). For relocation or salary, please email ${profile.email}` },
  { q: 'What does Emtious work on for IQVIA?', a: 'At Streams Tech, Emtious leads 9 global Scrum teams (100+ people) building AI, data and analytics SaaS products for IQVIA and its life sciences clients. They include Orchestrated Analytics, an AI Assistant, an AI Agent and a Data Service Product.' },
  { q: 'Tell me about Orchestrated Analytics', suggest: true, a: 'Orchestrated Analytics is an AI analytics platform that gives commercial and medical teams at 10+ global clients one view of market trends, production forecasts, health reporting and doctor collaboration. Emtious built AI into the reporting workflow, making reports 50%+ faster.' },
  { q: 'How did Emtious move from engineering to product work?', suggest: true, a: 'In three steps:\n\n• Nov 2016 to Nov 2019: full-stack software engineer at mPower\n• Nov 2019 to Jul 2021: Technical Project Manager at BRAC, owning delivery of 3+ web and mobile applications\n• Dec 2022 to now: Streams Tech, client IQVIA, as Agile Project Manager and, since Oct 2026, Senior Project Manager, owning the product roadmap and backlog' },
  { q: 'How does Emtious run product discovery?', a: 'By validating the problem before anything is built. At BRAC, Emtious validated problems through user research and user testing before development, then owned delivery from discovery to iteration.\n\nToday that research and the voice of the customer feed product strategy, roadmaps, PRDs, user stories and acceptance criteria for the AI and analytics products at Streams Tech.' },
  { q: 'How does Emtious prioritize a backlog?', a: 'Around high-impact features, with clear acceptance criteria and sprint readiness checks, balancing customer requests, technical debt and new investments. At Streams Tech this raised sprint success to 92% and delivery efficiency by 30%.' },
  { q: 'How can I get in touch with Emtious?', suggest: true, a: `Email is the fastest way: ${profile.email}\n\nPhone: ${profile.phone}\nLinkedIn: ${profile.linkedinLabel}\n\nEmtious is based in ${profile.location} (${profile.tzLabel}).` },
  { q: "What results has Emtious's work delivered?", a: 'Product outcomes: reports 50%+ faster on Orchestrated Analytics, loan accuracy up 35% with BMMS, monitoring up 40%+ with the Health Evaluation System, and manual work down 30%+ on FLAT SUIT.\n\nDelivery outcomes: sprint success up to 92%, delivery efficiency up 30% and defects down 35% at Streams Tech; 94% on-time delivery, 25% faster time-to-market and 20-30% lower downtime and operating costs at BRAC.' },
  { q: 'Which products has Emtious helped build?', a: products.map((p) => `• ${p.name}: ${p.kind} (${p.context})`).join('\n') },
  { q: 'What kind of products does Emtious lead?', a: 'AI, data and analytics SaaS products: AI analytics, AI assistants and agentic workflows. Answers are grounded in trusted sources, and agents are used only where steps and human review points are clear.' },
  { q: "What are Emtious's main skills?", a: skillGroups.map((g) => `• ${g.name}: ${g.items.slice(0, 6).join(', ')}`).join('\n') },
  // One per product, used by the "Ask AI" link on each case study.
  ...products.filter((p) => p.slug !== 'orchestrated-analytics').map((p) => ({
    q: `Tell me about ${p.name}`,
    a: `${p.name} is a ${p.kind.toLowerCase()} (${p.context}). ${p.text}\n\nProblem: ${p.problem}\nEmtious's role: ${p.myRole}\nOutcome: ${p.outcome}${p.improvements ? `\nWhat improved: ${p.improvements.join('; ')}.` : ''}`,
  })),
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

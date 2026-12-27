// Single source of truth for the curriculum.
// The sidebar, progress tracking and "next lesson" navigation are all generated from this file.
// Every lesson listed here MUST exist as `docs/<base><slug>.md`.

export interface Lesson {
  slug: string // file name without .md ('index' = overview page)
  title: string
  minutes: number // reading + walkthrough, or working time for labs and the capstone
}

export interface Module {
  id: string
  title: string
  base: string
  summary: string
  lab?: string // the interactive component used by this module's lab
  lessons: Lesson[]
}

export const modules: Module[] = [
  {
    id: '00',
    title: 'Start Here',
    base: '/start/',
    summary: 'How the course works, your toolkit, and the map every later module hangs off.',
    lessons: [
      { slug: 'index', title: 'Welcome & how to learn', minutes: 8 },
      { slug: 'toolkit', title: 'Your toolkit & three example businesses', minutes: 10 },
      { slug: 'mental-model', title: 'The business mental model', minutes: 12 },
    ],
  },
  {
    id: '01',
    title: 'How Business Models Work',
    base: '/modules/01-foundations/',
    summary: 'What a business model is, how to draw one, the revenue patterns, and what makes a model last.',
    lab: 'CanvasLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-what-is-a-model', title: 'What a business model really is', minutes: 14 },
      { slug: '02-canvas', title: 'Drawing it: Business Model Canvas & Lean Canvas', minutes: 15 },
      { slug: '03-revenue-patterns', title: 'The revenue pattern library', minutes: 18 },
      { slug: '04-moats', title: 'Moats: why customers stay and rivals struggle', minutes: 14 },
      { slug: 'lab', title: 'Lab: take three businesses apart', minutes: 40 },
    ],
  },
  {
    id: '02',
    title: 'Digital Product Models',
    base: '/modules/02-digital-products/',
    summary: 'Selling files, software and intelligence: one-off, subscription, freemium, usage and AI pricing.',
    lab: 'SubscriptionLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-digital-goods', title: 'One-off digital products: templates, courses, assets', minutes: 15 },
      { slug: '02-subscriptions', title: 'Subscriptions, SaaS & the churn ceiling', minutes: 18 },
      { slug: '03-freemium', title: 'Freemium, trials & open doors', minutes: 14 },
      { slug: '04-usage-ai', title: 'Usage, credits & outcomes: pricing AI products', minutes: 18 },
      { slug: 'lab', title: 'Lab: the subscription simulator', minutes: 40 },
    ],
  },
  {
    id: '03',
    title: 'Platforms, Attention & Ecosystems',
    base: '/modules/03-platforms/',
    summary: 'Marketplaces, advertising, app stores and games, open source and APIs.',
    lab: 'AudienceLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-marketplaces', title: 'Marketplaces & the cold start', minutes: 18 },
      { slug: '02-attention', title: 'Advertising, sponsorship & affiliate income', minutes: 15 },
      { slug: '03-apps-games', title: 'Apps, games & living inside a store', minutes: 17 },
      { slug: '04-open-source-apis', title: 'Open source, APIs & data products', minutes: 15 },
      { slug: 'lab', title: 'Lab: one audience, five models', minutes: 40 },
    ],
  },
  {
    id: '04',
    title: 'Creative Arts & Creators',
    base: '/modules/04-creative/',
    summary: 'Making a living from work people love: rights, art and craft, music, film and writing, membership and patronage.',
    lab: 'CreativeMixLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-rights', title: 'Rights & licensing: the asset behind the art', minutes: 17 },
      { slug: '02-art-craft', title: 'Art, design & craft: originals, editions, commissions', minutes: 17 },
      { slug: '03-music-film-words', title: 'Music, film, performance & books', minutes: 17 },
      { slug: '04-creators-patronage', title: 'Memberships, crowdfunding & grants', minutes: 17 },
      { slug: 'lab', title: 'Lab: design a creative income mix', minutes: 45 },
    ],
  },
  {
    id: '05',
    title: 'Services, Products & Places',
    base: '/modules/05-real-world/',
    summary: 'Business models you can touch: services, physical products, local places, and shared or circular models.',
    lab: 'CapacityLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-services', title: 'Services: freelance, retainers & productised offers', minutes: 16 },
      { slug: '02-physical-products', title: 'Physical products & e-commerce', minutes: 17 },
      { slug: '03-local-experiences', title: 'Local places, events & franchises', minutes: 15 },
      { slug: '04-shared-circular', title: 'Rental, repair, co-ops & social enterprise', minutes: 14 },
      { slug: 'lab', title: 'Lab: how full is full?', minutes: 35 },
    ],
  },
  {
    id: '06',
    title: 'Customers & Evidence',
    base: '/modules/06-evidence/',
    summary: 'Finding a real problem, sizing the market honestly, and testing before you build.',
    lab: 'MarketLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-customer-problem', title: 'Whose problem, exactly?', minutes: 17 },
      { slug: '02-market-competition', title: 'Market size & competition without fairy tales', minutes: 17 },
      { slug: '03-validation', title: 'Cheap tests: evidence before building', minutes: 17 },
      { slug: 'lab', title: 'Lab: a bottom-up market estimate', minutes: 60 },
    ],
  },
  {
    id: '07',
    title: 'Pricing',
    base: '/modules/07-pricing/',
    summary: 'Setting, packaging and changing a price, for software, services and art.',
    lab: 'PricingLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-value-price', title: 'Pricing from value, not from cost', minutes: 16 },
      { slug: '02-packaging', title: 'Packages, tiers & the psychology of choice', minutes: 15 },
      { slug: '03-changing-prices', title: 'Raising prices, discounting & saying no', minutes: 13 },
      { slug: 'lab', title: 'Lab: find the price', minutes: 40 },
    ],
  },
  {
    id: '08',
    title: 'The Numbers',
    base: '/modules/08-numbers/',
    summary: 'Unit economics, break-even, cash flow, a forecast you can defend, and where money comes from.',
    lab: 'CashLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-unit-economics', title: 'Unit economics: does one sale make sense?', minutes: 18 },
      { slug: '02-break-even-cash', title: 'Start-up costs, break-even & cash', minutes: 17 },
      { slug: '03-forecast', title: 'A forecast you can defend', minutes: 18 },
      { slug: '04-funding', title: 'Funding: bootstrapping, loans, grants, investors', minutes: 18 },
      { slug: 'lab', title: 'Lab: the 24-month cash forecast', minutes: 60 },
    ],
  },
  {
    id: '09',
    title: 'Getting Customers',
    base: '/modules/09-customers/',
    summary: 'Choosing channels, reading a funnel, launching, and keeping the people you win.',
    lab: 'FunnelLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-channels', title: 'Choosing one or two channels', minutes: 17 },
      { slug: '02-funnel', title: 'Funnels: where people leak out', minutes: 14 },
      { slug: '03-launch-retention', title: 'Launching, keeping & being recommended', minutes: 16 },
      { slug: 'lab', title: 'Lab: the funnel calculator', minutes: 40 },
    ],
  },
  {
    id: '10',
    title: 'Running It: Legal, Operations & Risk',
    base: '/modules/10-operations/',
    summary: 'Structure, contracts and tax basics, lean operations with AI, and planning for what goes wrong.',
    lab: 'RiskLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-legal-tax', title: 'Structure, contracts & tax: what to ask', minutes: 17 },
      { slug: '02-operations-ai', title: 'Operations, suppliers & AI in a small team', minutes: 15 },
      { slug: '03-risk', title: 'Risks, scenarios & the pre-mortem', minutes: 15 },
      { slug: 'lab', title: 'Lab: which assumption can sink you?', minutes: 40 },
    ],
  },
  {
    id: '11',
    title: 'Writing the Business Plan',
    base: '/modules/11-business-plan/',
    summary: 'Which plan for which reader, section by section, the financial pages, and the pitch.',
    lab: 'PlanReviewLab',
    lessons: [
      { slug: 'index', title: 'Module overview', minutes: 3 },
      { slug: '01-which-plan', title: 'Which plan, for which reader?', minutes: 13 },
      { slug: '02-section-by-section', title: 'The plan, section by section', minutes: 22 },
      { slug: '03-financial-pages', title: 'The financial pages', minutes: 16 },
      { slug: '04-pitch', title: 'The pitch & the hard questions', minutes: 16 },
      { slug: 'lab', title: 'Lab: review a flawed plan', minutes: 50 },
    ],
  },
  {
    id: '12',
    title: 'Capstone: Your Business Plan',
    base: '/modules/12-capstone/',
    summary: 'Turn everything into one plan, test it, present it, and start the first 90 days.',
    lab: 'PlanBuilder',
    lessons: [
      { slug: 'index', title: 'Capstone overview', minutes: 6 },
      { slug: '01-choose', title: 'Choose the model & decide what must be true', minutes: 60 },
      { slug: '02-build', title: 'Build the plan', minutes: 180 },
      { slug: '03-present', title: 'Present it & run the first 90 days', minutes: 60 },
    ],
  },
]

export const reference = {
  title: 'Reference',
  base: '/reference/',
  pages: [
    { slug: 'index', title: 'Reference home' },
    { slug: 'decision-guides', title: 'Decision guides' },
    { slug: 'cheatsheets', title: 'Cheat sheets' },
    { slug: 'templates', title: 'Templates & spreadsheet' },
    { slug: 'glossary', title: 'Glossary' },
    { slug: 'sources', title: 'Sources & further reading' },
  ],
}

export function lessonPath(m: Module, l: Lesson): string {
  return l.slug === 'index' ? m.base : `${m.base}${l.slug}`
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ module: m, lesson: l, path: lessonPath(m, l) })),
)

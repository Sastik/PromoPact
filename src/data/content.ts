export const partners = [
  { name: 'Northside Dental', metric: '+212%' },
  { name: 'Kettlebrook Coffee', metric: '+96k' },
  { name: 'Fitloop', metric: '6.2×' },
  { name: 'Haven Realty', metric: '+122' },
  { name: 'Lumen Skin', metric: '$142k' },
  { name: 'Orbit Legal', metric: '57 consults' },
  { name: 'Parcel & Co', metric: '+88%' },
  { name: 'Verde Studio', metric: '+3.1×' },
  { name: 'Tallow', metric: '+64%' },
  { name: 'Brightline', metric: '+41k' },
]

export const steps = [
  {
    id: '01',
    title: 'Register your company',
    summary:
      'Create a profile with domain, revenue, industry, employees, founding year, description and social accounts.',
    includes: [
      'Company profile',
      'Industry + ICP tags',
      'Social account connect',
      'Trust signals',
      'Domain verification',
    ],
    result: 'Verified org in minutes',
    price: 'Free to start',
    visual: 'register' as const,
  },
  {
    id: '02',
    title: 'Find Promo Partners',
    summary:
      'Discover relevant companies and send or receive mutual promotion requests that fit your audience.',
    includes: [
      'Smart matching',
      'Partner discovery',
      'Request inbox',
      'Fit score',
      'One-click accept',
    ],
    result: 'High-fit partner matches',
    price: 'From $49/mo',
    visual: 'partners' as const,
  },
  {
    id: '03',
    title: 'AI creates the magic',
    summary:
      'Once both sides agree, AI drafts promotional posts tailored for LinkedIn, Instagram, Reddit, X and Product Hunt.',
    includes: [
      'Multi-platform copy',
      'Brand voice match',
      'Hashtag packs',
      'CTA variants',
      'Image prompts',
    ],
    result: 'Ready-to-post drafts',
    price: 'Included',
    visual: 'ai' as const,
  },
  {
    id: '04',
    title: 'Mutual approval',
    summary:
      'Both companies review and approve the content before anything goes live — no surprises, full control.',
    includes: [
      'Side-by-side review',
      'Inline edits',
      'Version history',
      'Approve / request changes',
      'Publish checklist',
    ],
    result: 'Dual sign-off',
    price: 'Included',
    visual: 'approval' as const,
  },
  {
    id: '05',
    title: 'Promo Community',
    summary:
      'A dedicated feed where organizations share launches, offers, updates and promotional content.',
    includes: [
      'Community feed',
      'Launch posts',
      'Offer drops',
      'Warm intros',
      'Engagement signals',
    ],
    result: 'Ongoing organic reach',
    price: 'Included',
    visual: 'community' as const,
  },
]

export const caseStudies = [
  {
    name: 'Northside Dental',
    before: '4,200',
    after: '38,900',
    label: 'Partner reach / mo',
    industry: 'Healthcare',
    year: '2025',
    title: 'From cold ads to warm partner intros',
    body: 'Swapped ad spend for mutual LinkedIn promos with 12 local clinics and booked a full month of consults.',
    tags: ['LinkedIn', 'Partners'],
  },
  {
    name: 'Kettlebrook Coffee',
    before: '8,100',
    after: '96,400',
    label: 'Impressions / mo',
    industry: 'D2C',
    year: '2025',
    title: 'Reels that ride on partner audiences',
    body: 'Cross-promoted with complementary food brands and grew Instagram without boosting a single post.',
    tags: ['Instagram', 'Community'],
  },
  {
    name: 'Fitloop',
    before: '1.4×',
    after: '6.2×',
    label: 'Referral ROAS',
    industry: 'SaaS',
    year: '2025',
    title: 'Warm traffic beat paid acquisition',
    body: 'Partner launches on Product Hunt and X replaced cold ads and lifted trial-to-paid conversion.',
    tags: ['Product Hunt', 'X'],
  },
  {
    name: 'Haven Realty',
    before: '14',
    after: '122',
    label: 'Qualified leads / mo',
    industry: 'Real estate',
    year: '2025',
    title: 'Seller leads from partner networks',
    body: 'Mutual posts with local service brands filled the pipeline without portal fees.',
    tags: ['LinkedIn', 'Local'],
  },
  {
    name: 'Lumen Skin',
    before: '$18k',
    after: '$142k',
    label: 'Launch week revenue',
    industry: 'Beauty',
    year: '2025',
    title: 'Launch week powered by exchanges',
    body: 'Coordinated PromoPact drops across 9 partners sold out twice in the first month.',
    tags: ['Instagram', 'Launch'],
  },
  {
    name: 'Orbit Legal',
    before: '9',
    after: '57',
    label: 'Consults / mo',
    industry: 'Legal',
    year: '2025',
    title: 'Clients mentioning partner posts',
    body: 'Prospects started citing LinkedIn partner content on the first call — organic trust at scale.',
    tags: ['LinkedIn', 'Trust'],
  },
]

export const process = [
  {
    id: '01',
    title: 'Register',
    timing: 'Day 1',
    body: 'Set up your company profile, connect socials and define who you want to promote with.',
  },
  {
    id: '02',
    title: 'Match',
    timing: 'Day 2–3',
    body: 'Browse partners, send requests and accept mutual promotion agreements.',
  },
  {
    id: '03',
    title: 'Generate',
    timing: 'Week 1',
    body: 'AI drafts platform-ready posts. Both sides edit and approve before publish.',
  },
  {
    id: '04',
    title: 'Grow',
    timing: 'Ongoing',
    body: 'Publish, track reach and keep exchanging attention inside the Promo Community.',
  },
]

export const funnel = [
  { id: '01', label: 'Reach', value: '1,284,300', note: '3.7% become clicks' },
  { id: '02', label: 'Clicks', value: '48,120', note: '6.1% become leads' },
  { id: '03', label: 'Leads', value: '2,940', note: '11% become clients' },
  { id: '04', label: 'Clients', value: '312', note: '1 in 4,116 people reached' },
]

export const stats = [
  { id: '01', value: '+186%', label: 'avg organic growth', vs: 'vs last year' },
  { id: '02', value: '6.2×', label: 'partner-driven ROAS', vs: 'vs paid alone' },
  { id: '03', value: '4.1M', label: 'people reached in 2025', vs: 'via exchanges' },
  { id: '04', value: '140+', label: 'brands growing together', vs: 'on PromoPact' },
]

export const liveFeed = [
  'New partner match · Haven Realty · 2 min ago',
  'Promo approved · Northside Dental · 6 min ago',
  'Reel passed 48k views · Kettlebrook Coffee · 11 min ago',
  'Exchange live · Fitloop × Orbit Legal · 18 min ago',
  '#1 launch day · Lumen Skin · 26 min ago',
  '5-star review · Orbit Legal · 34 min ago',
  'New lead from partner post · Northside Dental · 41 min ago',
  '212 new followers · Lumen Skin · 1 h ago',
]

export const team = [
  { role: 'Strategy', name: 'Maya Chen', title: 'Founder & strategy lead' },
  { role: 'Growth', name: 'Jordan Reyes', title: 'Head of partnerships' },
  { role: 'Social', name: 'Amara Okafor', title: 'Community director' },
  { role: 'AI', name: 'Liam Novak', title: 'AI content lead' },
  { role: 'Content', name: 'Sofia Marín', title: 'Content lead' },
  { role: 'Design', name: 'Theo Park', title: 'Design lead' },
]

export const reviews = [
  {
    name: 'David Kim',
    role: 'Partner · Orbit Legal',
    metric: '57 consults/mo',
    quote:
      'Clients now mention our LinkedIn partner posts in the first call. That never happened before.',
    ago: 'now',
  },
  {
    name: 'Elena Rossi',
    role: 'Founder · Lumen Skin',
    metric: '$142k launch week',
    quote:
      'We coordinated PromoPact drops and sold out twice in the first month — without buying ads.',
    ago: '2m ago',
  },
  {
    name: 'Tom Alvarez',
    role: 'Broker · Haven Realty',
    metric: '122 leads/mo',
    quote:
      'Seller leads every week from partner audiences. We stopped buying leads from portals.',
    ago: '9m ago',
  },
  {
    name: 'Priya Nair',
    role: 'Growth lead · Fitloop',
    metric: '6.2× ROAS',
    quote:
      'The first platform that talks about exchanged attention, not clicks. Warm traffic paid back fast.',
    ago: '26m ago',
  },
  {
    name: 'Marcus Bell',
    role: 'Co-founder · Kettlebrook Coffee',
    metric: '96k followers',
    quote:
      'AI drafts look like us. We approve, partners post, and both brands grow.',
    ago: '1h ago',
  },
]

export const pricing = [
  {
    id: '01',
    name: 'Starter',
    blurb: 'One channel exchange, done properly.',
    monthly: 49,
    quarterly: 44,
    cta: 'Start with Starter',
    features: [
      '1 active promo partner',
      'AI drafts for 2 platforms',
      'Mutual approval flow',
      'Email support',
    ],
    featured: false,
  },
  {
    id: '02',
    name: 'Growth',
    blurb: 'Multiple partners working together.',
    monthly: 149,
    quarterly: 134,
    cta: 'Choose Growth',
    features: [
      '5 active promo partners',
      'AI drafts for all platforms',
      'Live exchange dashboard',
      'Community feed access',
      'Slack support',
    ],
    featured: true,
  },
  {
    id: '03',
    name: 'Scale',
    blurb: 'The full exchange engine for your brand.',
    monthly: 399,
    quarterly: 359,
    cta: 'Talk to us',
    features: [
      'Unlimited partners',
      'Dedicated success lead',
      'Custom brand voice',
      'Priority matching',
      'API + reporting',
    ],
    featured: false,
  },
]

export const faqs = [
  {
    q: 'How long until we see results?',
    tag: 'General',
    a: 'Most teams publish their first mutual promo within a week. Reach compounds as you add partners — many see measurable traffic in the first 2–4 weeks.',
  },
  {
    q: 'Do we have to sign a long contract?',
    tag: 'General',
    a: 'No. Plans are month-to-month with 30 days notice. Quarterly billing saves 10%.',
  },
  {
    q: 'Is ad spend included in the price?',
    tag: 'Pricing',
    a: 'There is no ad spend. PromoPact is built for organic exchange — you promote partners, they promote you.',
  },
  {
    q: 'Which industries do you work with?',
    tag: 'General',
    a: 'B2B and growth-stage brands across SaaS, services, local, D2C and professional firms. Matching prioritizes audience fit.',
  },
  {
    q: 'Who creates the content?',
    tag: 'Process',
    a: 'Our AI drafts posts for LinkedIn, Instagram, Reddit, X and Product Hunt. Both companies edit and must approve before publish.',
  },
  {
    q: 'How do you report results?',
    tag: 'Process',
    a: 'Every exchange gets plain-number reporting: reach, clicks, leads and partner attribution inside your dashboard.',
  },
  {
    q: 'Can you work with our in-house team?',
    tag: 'Process',
    a: 'Yes. Invite teammates, assign approvers and keep brand control while PromoPact handles matching and drafts.',
  },
  {
    q: 'What happens on the first call?',
    tag: 'General',
    a: 'We review your profile, ideal partners and channels, then map your first three exchange opportunities. You keep the plan either way.',
  },
]

export const insights = [
  {
    category: 'Growth',
    date: 'Sep 18, 2026',
    read: '7 min read',
    title: 'Stop buying attention: the case for mutual promotion',
    excerpt:
      'Why exchanging reach with fit partners beats cold ads for early-stage B2B brands.',
    hot: true,
  },
  {
    category: 'AI',
    date: 'Sep 04, 2026',
    read: '5 min read',
    title: 'How we write partner posts that still sound like you',
    excerpt:
      'Brand voice, approval loops and the 3 checks before anything goes live.',
  },
  {
    category: 'Community',
    date: 'Aug 21, 2026',
    read: '6 min read',
    title: 'Warm intros > cold clicks',
    excerpt:
      'What changes when your next lead already trusts a brand that trusts you.',
  },
]

export const navLinks = [
  { label: 'Services', href: '#how' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#why' },
  { label: 'Blog', href: '#insights' },
]

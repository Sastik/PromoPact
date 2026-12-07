/** Canonical site origin — override at build time with VITE_SITE_URL if needed. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://promopact.com'

export const SITE_NAME = 'PromoPact'
export const SITE_EMAIL = 'hello@promopact.com'

export const DEFAULT_DESCRIPTION =
  'How to grow a startup without ads: PromoPact helps companies grow through mutual promotion. Rank your startup, grow your business, and get discovered with partner reach.'

export const DEFAULT_KEYWORDS = [
  'how to grow a startup',
  'how to grow a company',
  'how to grow my business',
  'how to rank my startup',
  'startup growth',
  'grow business without ads',
  'B2B marketing exchange',
  'mutual promotion',
  'organic startup growth',
  'PromoPact',
].join(', ')

export type PageSeo = {
  title: string
  description: string
  path: string
  keywords?: string
}

export const pageSeo: Record<string, PageSeo> = {
  '/': {
    path: '/',
    title: 'How to Grow a Startup Without Ads | PromoPact',
    description: DEFAULT_DESCRIPTION,
    keywords: DEFAULT_KEYWORDS,
  },
  '/services': {
    path: '/services',
    title: 'Startup Growth Services — Partner Marketing | PromoPact',
    description:
      'Grow your company with partner promotions across LinkedIn, Instagram, Reddit, X and Product Hunt. One plan to grow your business organically.',
    keywords: 'startup growth services, how to grow a company, grow business online, partner marketing',
  },
  '/work': {
    path: '/work',
    title: 'Startup Growth Results & Case Studies | PromoPact',
    description:
      'See how startups grow with mutual promotion — real partner reach, leads and organic growth without buying ads.',
    keywords: 'startup growth case studies, how startups grow, grow company examples',
  },
  '/pricing': {
    path: '/pricing',
    title: 'Pricing to Grow Your Startup | PromoPact',
    description:
      'Simple plans to grow your business with partner exchanges. Start ranking your startup with organic attention.',
    keywords: 'startup growth pricing, grow my business plan, PromoPact pricing',
  },
  '/about': {
    path: '/about',
    title: 'About PromoPact — Helping Startups Grow',
    description:
      'PromoPact is the B2B marketing exchange for founders who want to grow a company through shared attention, not ad spend.',
    keywords: 'about PromoPact, how startups grow, company growth platform',
  },
  '/blog': {
    path: '/blog',
    title: 'How to Grow & Rank Your Startup — Insights | PromoPact',
    description:
      'Short plays on how to grow a startup, grow your business, and rank your startup with partner reach and organic marketing.',
    keywords: 'how to grow a startup, how to rank my startup, grow my business tips',
  },
}

/** Concise FAQ for AEO / FAQ schema — mirrors on-page answers. */
export const seoFaqs = [
  {
    q: 'How do I grow a startup without ads?',
    a: 'Match with fit partners, exchange promotions, and reach warm audiences. PromoPact drafts posts you both approve so startups grow from shared attention instead of paid spend.',
  },
  {
    q: 'How can a company grow faster?',
    a: 'Compound partner reach: each mutual promo puts your brand in front of another company’s buyers. Most teams publish in a week and see traffic in 2–4 weeks.',
  },
  {
    q: 'How do I start growing my business online?',
    a: 'Register your company, find promo partners, let AI draft multi-platform posts, approve together, then publish. That loop is how businesses grow on PromoPact.',
  },
  {
    q: 'How do I rank my startup and get discovered?',
    a: 'Rank through consistent partner content, Product Hunt and social proof, plus SEO-friendly pages. Exchanges build backlinks, mentions and trust signals search and AI engines notice.',
  },
]

import RwHero from '../framer-port/RwHero'
import RwClients from '../framer-port/RwClients'
import RwIntro from '../framer-port/RwIntro'
import RwServices from '../framer-port/RwServices'
import RwWork from '../framer-port/RwWork'
import RwFunnel from '../framer-port/RwFunnel'
import RwNumbers from '../framer-port/RwNumbers'
import RwFeed from '../framer-port/RwFeed'
import RwTeam from '../framer-port/RwTeam'
import RwReviews from '../framer-port/RwReviews'
import RwPricing from '../framer-port/RwPricing'
import RwFaq from '../framer-port/RwFaq'
import RwJournal from '../framer-port/RwJournal'
import RwCta from '../framer-port/RwCta'

const full = { width: '100%' } as const

export function HomePage() {
  return (
    <main>
      <RwHero
        {...({
          heading: 'Stop buying attention.|Start *exchanging* it!',
          eyebrow: 'Early access · 12 spots left',
          subCopy:
            'An AI-powered B2B marketing exchange platform where companies collaborate to promote each other and grow organically without spending on ads.',
          primary: "Let's join us",
          primaryLink: '/#cta',
          secondary: 'See how it works',
          secondaryLink: '/services',
          hint: 'You promote me · I promote you · we both grow',
          counterLabel: 'Partners reached via exchanges this month',
          counterStart: 1284300,
          services: 'LinkedIn, Instagram, Reddit, X, Product Hunt',
          showNav: false,
          navLinks: 'Services:/services, Work:/work, Pricing:/pricing, About:/about, Blog:/blog',
          style: { ...full, minHeight: '100vh' },
        } as any)}
      />

      <RwClients
        {...({
          eyebrow: '(00) Partners',
          heading: '{n} brands|*on our radar*.',
          line: 'SaaS and growth teams exchanging attention — not buying ads.',
          clients:
            'TargetGrid, Linear, Notion, Vercel, Figma, Stripe, Loom, Cal.com, Supabase, Clerk',
          style: full,
        } as any)}
      />

      <RwIntro
        {...({
          eyebrow: '(01) Why PromoPact',
          heading: 'Everyone is a crowd. We find|*your buyers*.',
          style: full,
        } as any)}
      />

      <RwServices
        {...({
          heading: 'Five steps.|*One growth loop.*',
          style: full,
        } as any)}
      />

      <RwWork {...({ style: full } as any)} />

      <RwFunnel
        {...({
          eyebrow: '(04) How we work',
          heading: 'From attention to|*clients*.',
          style: full,
        } as any)}
      />

      <RwNumbers
        {...({
          eyebrow: '(05) The numbers',
          heading: 'What our partners|*got* last year.',
          style: full,
        } as any)}
      />

      <RwFeed
        {...({
          eyebrow: '(06) Content',
          heading: 'Content that|*stops the scroll.*',
          style: full,
        } as any)}
      />

      <RwTeam {...({ style: full } as any)} />
      <RwReviews {...({ style: full } as any)} />

      <div id="pricing-home">
        <RwPricing {...({ style: full } as any)} />
      </div>

      <RwFaq
        {...({
          eyebrow: '(09) FAQ',
          heading: 'Questions,|*answered.*',
          style: full,
        } as any)}
      />

      <RwJournal {...({ style: full } as any)} />

      <div id="cta">
        <RwCta
          {...({
            heading: 'Ready to be|*seen?*',
            style: full,
          } as any)}
        />
      </div>
    </main>
  )
}

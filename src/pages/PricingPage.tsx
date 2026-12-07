import RwPageHero from '../framer-port/RwPageHero'
import RwPricing from '../framer-port/RwPricing'
import RwCompare from '../framer-port/RwCompare'
import RwFaq from '../framer-port/RwFaq'
import RwCta from '../framer-port/RwCta'

const full = { width: '100%' } as const

export function PricingPage() {
  return (
    <main>
      <RwPageHero
        {...({
          ground: 'chalk',
          object: 'pulse',
          eyebrow: '(08) Pricing',
          title: 'Simple monthly|*retainers*.',
          lead: 'Pick the channels you need. Every plan comes with a strategist, a live dashboard and plain-number reports. No long contracts.',
          primary: "Let's join us",
          primaryLink: '/#cta',
          secondary: 'Compare plans',
          secondaryLink: '#compare',
          meta: 'SEO;Social media;Paid ads;Content;Web design;Branding',
          scrollCue: 'Scroll',
          style: full,
        } as any)}
      />
      <RwPricing {...({ style: full } as any)} />
      <div id="compare">
        <RwCompare {...({ style: full } as any)} />
      </div>
      <RwFaq
        {...({
          eyebrow: '(09) FAQ',
          heading: 'Questions,|*answered.*',
          style: full,
        } as any)}
      />
      <RwCta
        {...({
          heading: 'Ready to be|*seen?*',
          style: full,
        } as any)}
      />
    </main>
  )
}

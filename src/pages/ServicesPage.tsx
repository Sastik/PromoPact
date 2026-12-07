import RwPageHero from '../framer-port/RwPageHero'
import RwServiceGrid from '../framer-port/RwServiceGrid'
import RwFunnel from '../framer-port/RwFunnel'
import RwFaq from '../framer-port/RwFaq'
import RwCta from '../framer-port/RwCta'

const full = { width: '100%' } as const

export function ServicesPage() {
  return (
    <main>
      <RwPageHero
        {...({
          ground: 'chalk',
          object: 'search',
          eyebrow: '(02) Services',
          title: 'Six channels.|*One* growth plan.',
          lead: 'Grow your startup across SEO, social, content and partner promos — one plan to grow your business and rank where buyers look.',
          primary: "Let's join us",
          primaryLink: '/#cta',
          secondary: 'See pricing',
          secondaryLink: '/pricing',
          meta: 'SEO;Social media;Paid ads;Content;Web design;Branding',
          scrollCue: 'Scroll',
          style: full,
        } as any)}
      />
      <RwServiceGrid {...({ style: full } as any)} />
      <RwFunnel
        {...({
          eyebrow: '(04) How we work',
          heading: 'From attention to|*clients*.',
          style: full,
        } as any)}
      />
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

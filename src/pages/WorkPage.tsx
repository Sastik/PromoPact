import RwPageHero from '../framer-port/RwPageHero'
import RwWorkGrid from '../framer-port/RwWorkGrid'
import RwNumbers from '../framer-port/RwNumbers'
import RwCta from '../framer-port/RwCta'

const full = { width: '100%' } as const

export function WorkPage() {
  return (
    <main>
      <RwPageHero
        {...({
          ground: 'dark',
          object: 'chart',
          eyebrow: '(03) Case studies',
          title: 'Results you can|*count*.',
          lead: 'Every case shows the number we were hired to move, where it started and where it is now.',
          primary: 'Let's join us',
          primaryLink: '/#cta',
          secondary: 'See pricing',
          secondaryLink: '/pricing',
          meta: 'SEO;Social media;Paid ads;Content;Web design;Branding',
          scrollCue: 'Scroll',
          chartLabel: 'Organic traffic · last 12 months',
          chartKpi: '+212%',
          style: full,
        } as any)}
      />
      <RwWorkGrid {...({ style: full } as any)} />
      <RwNumbers
        {...({
          eyebrow: '(05) The numbers',
          heading: 'What our partners|*got* last year.',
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

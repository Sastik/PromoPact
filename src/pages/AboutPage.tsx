import RwAbout from '../framer-port/RwAbout'
import RwTeam from '../framer-port/RwTeam'
import RwReviews from '../framer-port/RwReviews'
import RwCta from '../framer-port/RwCta'

const full = { width: '100%' } as const

export function AboutPage() {
  return (
    <main>
      <RwAbout {...({ style: full } as any)} />
      <RwTeam {...({ style: full } as any)} />
      <RwReviews {...({ style: full } as any)} />
      <RwCta
        {...({
          heading: 'Ready to be|*seen?*',
          style: full,
        } as any)}
      />
    </main>
  )
}

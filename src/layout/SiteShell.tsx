import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import RwLoader from '../framer-port/RwLoader'
import RwSmooth from '../framer-port/RwSmooth'
import RwPageTrans from '../framer-port/RwPageTrans'
import RwHeader from '../framer-port/RwHeader'
import RwFooter from '../framer-port/RwFooter'
import { Seo } from '../seo/Seo'

const full = { width: '100%' } as const

/** Turn Framer <a href="/path"> clicks into client-side navigations. */
function useSpaLinks() {
  const navigate = useNavigate()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return
      }
      const a = (e.target as HTMLElement | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (!href.startsWith('/') || href.startsWith('//')) return
      if (a.target && a.target !== '_self') return
      e.preventDefault()
      navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])
}

export function SiteShell() {
  const location = useLocation()
  useSpaLinks()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#08090a]">
      <Seo />
      <RwLoader
        enabled
        label="Exchanging the right attention"
        countLabel="Partners reached"
        count={1284300}
        unit="people"
        skipLabel="Click or press Esc to skip"
        skipLabelTouch="Tap to skip"
        duration={2.4}
        once
        respectRm
      />
      <RwPageTrans />
      <RwSmooth smoothness={0.1} wheelSpeed={1} anchorOffset={72} />
      <RwHeader
        {...({
          style: full,
          links: 'Services:/services, Work:/work, Pricing:/pricing, About:/about, Blog:/blog',
          ctaLabel: "Let's join us",
          ctaLink: '/#cta',
        } as any)}
      />

      <Outlet />

      <RwFooter {...({ style: full } as any)} />
    </div>
  )
}

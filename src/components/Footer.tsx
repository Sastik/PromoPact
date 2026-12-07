import { useEffect, useState } from 'react'
import { Calendar } from 'lucide-react'
import { Logo } from './ui/Logo'

const columns = [
  {
    title: 'Product',
    links: ['How it works', 'Partners', 'Pricing', 'Community', 'FAQ'],
  },
  {
    title: 'Company',
    links: ['About', 'Team', 'Careers', 'Contact', 'Blog'],
  },
  {
    title: 'Channels',
    links: ['LinkedIn', 'Instagram', 'Reddit', 'X', 'Product Hunt'],
  },
]

export function Footer() {
  const [time, setTime] = useState('--:--')

  useEffect(() => {
    const tick = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'America/New_York',
        }).format(new Date()),
      )
    }
    tick()
    const id = window.setInterval(tick, 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <footer className="border-t border-line-dark bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-4 py-16 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1.8fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/65">
              You promote me. I promote you. We both grow. AI-powered B2B marketing
              exchange — without buying ads.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-dark px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/70">
              <span className="h-2 w-2 rounded-full bg-lime animate-pulse-dot" />
              Early access · 12 spots left
            </div>
            <a
              href="#cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-3 text-[14px] font-semibold text-ink"
            >
              Book a strategy call
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime">
                <Calendar className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/45">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#top" className="text-[14px] text-cream/75 transition hover:text-cream">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-6 text-[13px] text-cream/50 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} PromoPact</div>
          <div className="flex flex-wrap gap-4">
            <a href="#top" className="hover:text-cream">
              Privacy
            </a>
            <a href="#top" className="hover:text-cream">
              Terms
            </a>
            <a href="#top" className="hover:text-cream">
              Cookies
            </a>
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em]">
            Local time {time} · New York
          </div>
        </div>
      </div>
    </footer>
  )
}

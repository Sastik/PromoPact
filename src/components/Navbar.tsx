import { useEffect, useState } from 'react'
import { Menu, UserPlus, X } from 'lucide-react'
import { Logo } from './ui/Logo'
import { FancyButton } from './ui/FancyButton'

const links = [
  { label: 'Services', href: '#how' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#why' },
  { label: 'Blog', href: '#insights' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [glass, setGlass] = useState(false)

  useEffect(() => {
    const onScroll = () => setGlass(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={`pointer-events-auto mx-auto flex max-w-[calc(min(1520px,92vw)+3rem)] items-center gap-4 px-[calc(1.5rem+12px)] transition duration-500 ${
          glass ? 'pt-4' : 'pt-[22px]'
        }`}
      >
        <Logo className="shrink-0" />

        <nav
          className={`mx-auto hidden items-center gap-1 rounded-full p-[5px] lg:flex ${
            glass
              ? 'bg-ink/70 shadow-[inset_0_0_0_1px_rgba(238,238,232,0.14)] backdrop-blur-[14px]'
              : 'bg-ink/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] backdrop-blur-[14px]'
          }`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-cream/85 transition hover:bg-white/10 hover:text-cream"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <FancyButton
            href="#cta"
            variant="quiet"
            icon={<UserPlus className="h-3.5 w-3.5" />}
            className="hidden sm:inline-flex"
          >
            Let's join us
          </FancyButton>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-cream backdrop-blur lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="pointer-events-auto mt-3 border-t border-white/10 bg-ink/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-cream"
              >
                {link.label}
              </a>
            ))}
            <a href="#cta" onClick={() => setOpen(false)} className="mt-2 text-lime">
              Let's join us
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}

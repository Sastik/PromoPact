import { useState, type FormEvent } from 'react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'

export function CTA() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="cta" className="bg-ink py-20 text-cream md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <SectionLabel index="11" label="Free audit" dark />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-6 max-w-xl text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              Get a free 30-minute audit of your brand, socials and partner fit.
            </h2>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-cream/70">
              You keep the plan, whether we work together or not. No spam. We reply within
              2 hours.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          {sent ? (
            <div className="rounded-[28px] border border-line-dark bg-white/5 p-8">
              <div className="font-display text-3xl font-semibold tracking-[-0.03em]">
                You&apos;re on the list.
              </div>
              <p className="mt-3 text-cream/70">
                We&apos;ll reach out shortly with a time to map your first Promo Partners.
              </p>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-[28px] border border-line-dark bg-white/5 p-6 md:p-8"
            >
              <div className="grid gap-4">
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/50">
                    Work email
                  </span>
                  <input
                    required
                    type="email"
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-2xl border border-line-dark bg-ink px-4 py-3 text-cream outline-none placeholder:text-cream/30 focus:border-lime"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/50">
                    Company
                  </span>
                  <input
                    required
                    type="text"
                    placeholder="Acme Inc."
                    className="mt-2 w-full rounded-2xl border border-line-dark bg-ink px-4 py-3 text-cream outline-none placeholder:text-cream/30 focus:border-lime"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/50">
                    What do you want to exchange?
                  </span>
                  <textarea
                    rows={3}
                    placeholder="LinkedIn reach, Product Hunt launch, local audience…"
                    className="mt-2 w-full resize-none rounded-2xl border border-line-dark bg-ink px-4 py-3 text-cream outline-none placeholder:text-cream/30 focus:border-lime"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-lime px-5 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-lime-dim"
                >
                  Book my free audit
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

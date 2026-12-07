import { useState } from 'react'
import { Check } from 'lucide-react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { pricing } from '../data/content'

export function Pricing() {
  const [annualish, setAnnualish] = useState(false)

  return (
    <section id="pricing" className="bg-bone-dark/50 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="08" label="Pricing" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                Pick the partners you need. Every plan includes AI drafts, approval and
                plain-number reports.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="inline-flex rounded-full border border-line bg-white p-1">
            <button
              type="button"
              onClick={() => setAnnualish(false)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                !annualish ? 'bg-ink text-cream' : 'text-ink/70'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnualish(true)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                annualish ? 'bg-ink text-cream' : 'text-ink/70'
              }`}
            >
              Quarterly <span className="text-lime">−10%</span>
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {pricing.map((plan, i) => {
            const price = annualish ? plan.quarterly : plan.monthly
            return (
              <Reveal key={plan.id} delay={i * 0.06}>
                <div
                  className={`relative flex h-full flex-col rounded-[28px] border p-6 ${
                    plan.featured
                      ? 'border-ink bg-ink text-cream'
                      : 'border-line bg-bone text-ink'
                  }`}
                >
                  {plan.featured ? (
                    <span className="absolute top-5 right-5 rounded-full bg-lime px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                      Most picked
                    </span>
                  ) : null}
                  <div
                    className={`font-mono text-[12px] ${plan.featured ? 'text-lime' : 'text-muted'}`}
                  >
                    {plan.id}
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em]">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] ${plan.featured ? 'text-cream/70' : 'text-muted'}`}
                  >
                    {plan.blurb}
                  </p>
                  <div className="mt-6 flex items-end gap-1">
                    <span className="font-display text-5xl font-semibold tracking-[-0.04em]">
                      ${price}
                    </span>
                    <span
                      className={`mb-1 text-[14px] ${plan.featured ? 'text-cream/60' : 'text-muted'}`}
                    >
                      /mo
                    </span>
                  </div>
                  <div
                    className={`mt-1 font-mono text-[11px] uppercase tracking-[0.1em] ${
                      plan.featured ? 'text-cream/50' : 'text-muted'
                    }`}
                  >
                    Billed {annualish ? 'quarterly' : 'monthly'} · cancel anytime
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[14px]">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.featured ? 'text-lime' : 'text-ink'
                          }`}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#cta"
                    className={`mt-8 inline-flex items-center justify-center rounded-full px-4 py-3 text-[14px] font-semibold transition ${
                      plan.featured
                        ? 'bg-lime text-ink hover:bg-lime-dim'
                        : 'bg-ink text-cream hover:bg-ink-soft'
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          No long contracts · 30 days notice · grow by exchanging, not buying ads
        </Reveal>
      </div>
    </section>
  )
}

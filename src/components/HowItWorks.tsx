import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { steps } from '../data/content'

function StepVisual({ type }: { type: (typeof steps)[number]['visual'] }) {
  if (type === 'register') {
    return (
      <div className="space-y-3 rounded-2xl border border-line bg-white p-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Company profile
        </div>
        {['Domain verified', 'Industry · SaaS', 'Employees · 12–50', 'Socials connected'].map(
          (row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-xl bg-bone px-3 py-2 text-[14px]"
            >
              <span>{row}</span>
              <span className="h-2 w-2 rounded-full bg-lime" />
            </div>
          ),
        )}
      </div>
    )
  }

  if (type === 'partners') {
    return (
      <div className="space-y-2 rounded-2xl border border-line bg-white p-4">
        {['Fitloop · 94% fit', 'Lumen Skin · 91% fit', 'Orbit Legal · 88% fit'].map((row, i) => (
          <div
            key={row}
            className={`flex items-center justify-between rounded-xl px-3 py-3 text-[14px] ${
              i === 0 ? 'bg-lime text-ink' : 'bg-bone'
            }`}
          >
            <span>{row}</span>
            <span className="font-mono text-[11px] uppercase">Request</span>
          </div>
        ))}
      </div>
    )
  }

  if (type === 'ai') {
    return (
      <div className="rounded-2xl border border-line bg-ink p-4 text-cream">
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
          AI draft · LinkedIn
        </div>
        <p className="mt-3 text-[14px] leading-relaxed text-cream/85">
          “We teamed up with @Fitloop to share how warm partner traffic beat our paid
          acquisition by 6.2× — here&apos;s the playbook…”
        </p>
        <div className="mt-4 flex gap-2">
          {['LinkedIn', 'X', 'Reddit'].map((p) => (
            <span
              key={p}
              className="rounded-full border border-line-dark px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'approval') {
    return (
      <div className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-2">
        {['Your approval', 'Partner approval'].map((label, i) => (
          <div key={label} className="rounded-xl bg-bone p-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {label}
            </div>
            <div className="mt-3 font-display text-2xl font-semibold">
              {i === 0 ? 'Approved' : 'Pending'}
            </div>
            <div
              className={`mt-2 h-2 rounded-full ${i === 0 ? 'bg-lime' : 'bg-ink/15'}`}
            />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-2 rounded-2xl border border-line bg-white p-4">
      {[
        'Launch · Fitloop open beta',
        'Offer · 20% for partner readers',
        'Update · Northside Dental case',
      ].map((row) => (
        <div key={row} className="rounded-xl bg-bone px-3 py-3 text-[14px]">
          {row}
        </div>
      ))}
    </div>
  )
}

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const step = steps[active]

  return (
    <section id="how" className="bg-bone-dark/50 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="02" label="How it works" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                Register, match, generate, approve, grow — one exchange loop.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-ink/70 transition hover:text-ink"
            >
              All plans <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-2">
            {steps.map((s, i) => {
              const open = i === active
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                    open
                      ? 'border-ink bg-ink text-cream'
                      : 'border-line bg-bone hover:border-ink/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[12px] ${open ? 'text-lime' : 'text-muted'}`}
                      >
                        {s.id}
                      </span>
                      <span className="font-display text-lg font-semibold tracking-[-0.02em]">
                        {s.title}
                      </span>
                    </div>
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full ${
                        open ? 'bg-lime text-ink' : 'bg-ink/5'
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <Reveal>
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="rounded-[28px] border border-line bg-bone p-5 md:p-8"
              >
                <StepVisual type={step.visual} />
                <h3 className="font-display mt-6 text-2xl font-semibold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  {step.summary}
                </p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      What&apos;s included
                    </div>
                    <ul className="mt-3 space-y-2">
                      {step.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-[14px]">
                          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-ink p-5 text-cream">
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                      Outcome
                    </div>
                    <div className="mt-3 font-display text-2xl font-semibold">
                      {step.result}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-line-dark pt-4 text-[14px]">
                      <span className="text-cream/70">{step.price}</span>
                      <a href="#cta" className="inline-flex items-center gap-1 text-lime">
                        Explore <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

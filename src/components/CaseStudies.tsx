import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { caseStudies } from '../data/content'

export function CaseStudies() {
  const [active, setActive] = useState(0)
  const study = caseStudies[active]
  const [slider, setSlider] = useState(72)

  return (
    <section id="work" className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="03" label="Case studies" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                Six brands, six channels, one habit: report the number that pays the bills.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a
              href="#insights"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-ink/70"
            >
              All case studies <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2">
          {caseStudies.map((c, i) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] transition ${
                i === active
                  ? 'border-ink bg-ink text-cream'
                  : 'border-line bg-white/50 text-ink hover:border-ink/30'
              }`}
            >
              {c.name} {c.before} → {c.after}
            </button>
          ))}
        </div>

        <Reveal className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[28px] border border-line bg-ink p-6 text-cream md:p-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                  After
                </div>
                <motion.div
                  key={study.after}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display mt-2 text-[clamp(3rem,8vw,5.5rem)] leading-none font-semibold tracking-[-0.05em]"
                >
                  {study.after}
                </motion.div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/50">
                  Before
                </div>
                <div className="mt-1 font-display text-3xl text-cream/55">{study.before}</div>
              </div>
            </div>

            <div className="mt-8">
              <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream/50">
                Compare before and after
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="mt-3 w-full accent-lime"
                aria-label="Compare before and after"
              />
              <div
                className="mt-4 h-3 overflow-hidden rounded-full bg-white/10"
                style={{ opacity: 0.9 }}
              >
                <div className="h-full rounded-full bg-lime" style={{ width: `${slider}%` }} />
              </div>
            </div>

            <div className="mt-8 border-t border-line-dark pt-5 font-mono text-[12px] uppercase tracking-[0.12em] text-cream/60">
              {study.name} · {study.year} · {study.label}
            </div>
          </div>

          <div className="rounded-[28px] border border-line bg-white p-6 md:p-8">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-bone px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em]">
                {study.industry}
              </span>
              <span className="rounded-full bg-bone px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em]">
                {study.year}
              </span>
            </div>
            <h3 className="font-display mt-5 text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.1] font-semibold tracking-[-0.03em]">
              {study.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{study.body}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-[13px]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href="#cta"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-cream"
            >
              Read the case <ArrowUpRight className="h-4 w-4 text-lime" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

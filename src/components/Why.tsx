import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'

export function Why() {
  return (
    <section id="why" className="bg-bone py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Reveal>
            <SectionLabel index="01" label="Why PromoPact" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-6 max-w-xl text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              Most brands aren&apos;t invisible. They&apos;re talking to the wrong people.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted md:text-[17px]">
              We help you find companies whose audiences already buy what you sell — then
              you promote each other. AI handles the posts. You keep the approval.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href="#cta"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/60 px-4 py-2.5 text-[14px] font-medium transition hover:bg-white"
            >
              About us
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ['Founded', '2024'],
              ['Team', '12 people'],
              ['HQ', 'Remote-first'],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {k}
                </div>
                <div className="mt-1 font-display text-lg font-semibold">{v}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-ink p-6 text-cream md:p-8">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-lime/20 blur-3xl" />
          <div className="font-mono text-[12px] uppercase tracking-[0.14em] text-cream/55">
            1,200 people in the crowd
          </div>
          <div className="mt-4 font-display text-[clamp(2.8rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.04em]">
            1 in 12
          </div>
          <div className="mt-2 text-cream/70">is your buyer</div>

          <div className="mt-10 space-y-3">
            {[
              ['Search', '312 searching “B2B growth tool”'],
              ['Feeds', '1,204 following #startup'],
              ['Audiences', '88 lookalike partner matches'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line-dark bg-white/5 px-4 py-3"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                  {label}
                </span>
                <span className="text-right text-[14px] text-cream/85">{value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

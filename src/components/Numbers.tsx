import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { liveFeed, stats } from '../data/content'

export function Numbers() {
  return (
    <section className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="05" label="The numbers" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                Every partner gets this report each month. These are the averages.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-lime" />
            <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
              Partner report · 2025 · Live
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat, i) => (
              <Reveal key={stat.id} delay={i * 0.05}>
                <div className="rounded-[24px] border border-line bg-white p-5">
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {stat.id}
                  </div>
                  <div className="font-display mt-3 text-4xl font-semibold tracking-[-0.04em]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[15px]">{stat.label}</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {stat.vs}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="rounded-[28px] border border-line bg-ink p-5 text-cream md:p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
              Live activity
            </div>
            <div className="mt-4 max-h-[360px] space-y-3 overflow-hidden">
              {liveFeed.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-line-dark bg-white/5 px-4 py-3 text-[14px] text-cream/85"
                >
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lime align-middle" />
                  {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

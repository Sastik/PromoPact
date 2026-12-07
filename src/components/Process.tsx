import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { funnel, process } from '../data/content'

export function Process() {
  return (
    <section className="bg-bone-dark/40 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <Reveal>
          <SectionLabel index="04" label="How we work" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            Every exchange runs the same four steps. You see the funnel fill every week.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {process.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.06}>
              <div className="h-full rounded-[24px] border border-line bg-bone p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-lime">{step.id}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {step.timing}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-semibold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 overflow-hidden rounded-[28px] border border-line bg-ink p-6 text-cream md:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/50">
            A typical partner funnel · last 90 days
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {funnel.map((item) => (
              <div key={item.id} className="rounded-2xl border border-line-dark bg-white/5 p-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-lime">
                  {item.id} {item.label}
                </div>
                <div className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em]">
                  {item.value}
                </div>
                <div className="mt-2 text-[13px] text-cream/60">{item.note}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

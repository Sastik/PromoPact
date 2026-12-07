import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { partners } from '../data/content'

export function Partners() {
  const loop = [...partners, ...partners]

  return (
    <section id="partners" className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <Reveal>
          <SectionLabel index="00" label="Partners" />
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <h2 className="font-display max-w-3xl text-[clamp(1.8rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-ink">
              Local clinics, cafés and SaaS teams to national brands. Every one of them
              came to exchange attention — not buy it.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4 border-t border-line pt-5 lg:border-t-0 lg:pt-0">
            <div className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-ink">
              <span className="tracking-normal text-ink">★★★★★</span>
              <span>4.9 · 126 reviews</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
              <span className="relative grid h-4 w-4 place-items-center">
                <span className="absolute inset-0 rounded-full border border-lime" />
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" />
              </span>
              Last ping · Haven Realty · +122
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 overflow-hidden border-y border-line bg-bone-dark/40">
        <div className="marquee-track flex w-max gap-3 py-5 pl-3">
          {loop.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex min-w-[220px] items-center justify-between gap-6 rounded-2xl border border-line bg-bone px-5 py-4"
            >
              <span className="font-display text-[17px] font-medium tracking-[-0.02em]">
                {p.name}
              </span>
              <span className="font-mono text-[13px] text-ink/70">{p.metric}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { insights } from '../data/content'

export function Insights() {
  return (
    <section id="insights" className="bg-bone-dark/40 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="10" label="Insights" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display mt-6 max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
                What we learn running exchanges every week — written so you can use it too.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a href="#insights" className="inline-flex items-center gap-2 text-[14px] font-medium">
              All articles <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {insights.map((post, i) => (
            <Reveal key={post.title} delay={i * 0.06}>
              <a
                href="#cta"
                className="group flex h-full flex-col rounded-[24px] border border-line bg-bone p-5 transition hover:border-ink/30"
              >
                {post.hot ? (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-full bg-lime px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                    ▲ 2.4k reads this week
                  </span>
                ) : null}
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {post.category} · {post.date} · {post.read}
                </div>
                <h3 className="font-display mt-4 text-xl font-semibold tracking-[-0.02em] group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <div className="mt-5 inline-flex items-center gap-1 text-[13px] font-medium">
                  Read <ArrowUpRight className="h-4 w-4" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

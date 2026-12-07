import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { reviews } from '../data/content'

export function Reviews() {
  return (
    <section className="bg-bone py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Reveal>
              <SectionLabel index="07" label="Reviews" />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="font-display mt-6 text-[clamp(4rem,10vw,7rem)] leading-none font-semibold tracking-[-0.05em]">
                4.9
              </div>
              <div className="mt-2 font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
                126 client reviews
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-3">
              {[
                ['Google', '4.9'],
                ['Clutch', '5.0'],
                ['G2', '4.8'],
              ].map(([name, score]) => (
                <div
                  key={name}
                  className="rounded-full border border-line bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em]"
                >
                  {name} {score}
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-muted">
                Our average partner has been exchanging for 1.4 years. These are the
                messages that land when the numbers move.
              </p>
              <a
                href="#work"
                className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium"
              >
                Read case studies <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          <div className="space-y-3">
            {reviews.map((review, i) => (
              <Reveal key={review.name} delay={i * 0.04}>
                <article className="rounded-[24px] border border-line bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                        PromoPact
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {review.ago}
                      </span>
                    </div>
                    <span className="font-mono text-[12px] text-ink/70">{review.metric}</span>
                  </div>
                  <p className="mt-4 text-[16px] leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
                  <div className="mt-4 border-t border-line pt-3">
                    <div className="font-display font-semibold">{review.name}</div>
                    <div className="text-[13px] text-muted">{review.role}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

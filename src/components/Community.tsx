import { ArrowUpRight } from 'lucide-react'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { team } from '../data/content'

export function Community() {
  return (
    <section className="bg-bone-dark/40 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <Reveal>
          <SectionLabel index="06" label="Community" />
        </Reveal>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              We plan, draft, approve and post with partners every week — made for how each
              platform actually works.
            </h2>
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                ['4.1M', 'views last month'],
                ['38k', 'saves'],
                ['+212%', 'reach'],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl font-semibold tracking-[-0.03em]">
                    {n}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {l}
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#how"
              className="mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-ink/70"
            >
              Promo Community feed <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal delay={0.1} className="rounded-[28px] border border-line bg-bone p-6">
            <p className="text-[15px] leading-relaxed text-muted">
              Every account gets a senior lead for each channel you activate. No juniors
              learning on your budget, no hand-offs — just mutual growth.
            </p>
            <a
              href="#cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] font-medium text-cream"
            >
              Meet the team <ArrowUpRight className="h-4 w-4 text-lime" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.04}>
              <a
                href="#cta"
                className="group flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-ink/30"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {member.role}
                  </div>
                  <div className="font-display mt-1 text-lg font-semibold tracking-[-0.02em]">
                    {member.name}
                  </div>
                  <div className="mt-1 text-[13px] text-muted">{member.title}</div>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-ink transition group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

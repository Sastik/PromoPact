import { useState } from 'react'
import { Calendar, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionLabel } from './ui/SectionLabel'
import { Reveal } from './ui/Reveal'
import { faqs } from '../data/content'

export function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-bone py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 md:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal>
            <SectionLabel index="09" label="FAQ" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-6 text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
              Still unsure?
            </h2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-muted">
              Ask us on a free 30-minute call. We look at your profile and partners live —
              you keep the plan either way.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#cta"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-3 text-[14px] font-semibold text-ink"
            >
              Let's join us
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-lime">
                <Calendar className="h-3.5 w-3.5" />
              </span>
            </a>
            <div className="mt-6 text-[14px] text-muted">
              Or write to{' '}
              <a href="mailto:hello@promopact.com" className="text-ink underline">
                hello@promopact.com
              </a>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                We reply within 2 hours
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal key={faq.q} delay={i * 0.03}>
                <div className="overflow-hidden rounded-2xl border border-line bg-white">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] text-lime">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          {faq.tag}
                        </span>
                      </div>
                      <div className="mt-1 font-display text-lg font-semibold tracking-[-0.02em]">
                        {faq.q}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                      >
                        <p className="border-t border-line px-5 py-4 text-[14px] leading-relaxed text-muted">
                          {faq.a}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

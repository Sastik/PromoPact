import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type IntroProps = {
  onDone: () => void
}

export function Intro({ onDone }: IntroProps) {
  const [phase, setPhase] = useState<'show' | 'leave' | 'gone'>('show')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      onDone()
      setPhase('gone')
      return
    }

    const leaveTimer = window.setTimeout(() => setPhase('leave'), 2200)
    const doneTimer = window.setTimeout(() => {
      setPhase('gone')
      onDone()
    }, 3200)

    const skip = () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      setPhase('gone')
      onDone()
    }

    window.addEventListener('keydown', skip)
    window.addEventListener('click', skip, { once: true })

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      window.removeEventListener('keydown', skip)
    }
  }, [onDone])

  return (
    <AnimatePresence>
      {phase !== 'gone' ? (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink text-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* expanding lime → ink wipe */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-lime"
            initial={{ clipPath: 'circle(0px at 50% 50%)' }}
            animate={
              phase === 'leave'
                ? { clipPath: 'circle(0px at 50% 50%)' }
                : { clipPath: 'circle(150vmax at 50% 50%)' }
            }
            transition={{ duration: phase === 'leave' ? 0.55 : 0.85, ease: [0.6, 0, 0.2, 1] }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0 bg-ink"
            initial={{ clipPath: 'circle(0px at 50% 50%)' }}
            animate={
              phase === 'leave'
                ? { clipPath: 'circle(0px at 50% 50%)' }
                : { clipPath: 'circle(150vmax at 50% 50%)' }
            }
            transition={{
              duration: phase === 'leave' ? 0.55 : 0.85,
              delay: phase === 'leave' ? 0 : 0.04,
              ease: [0.6, 0, 0.2, 1],
            }}
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 50%, color-mix(in srgb, #d4ff3a 9%, transparent), transparent 42%)',
            }}
          />

          <div className="absolute inset-x-0 top-8 flex justify-between px-8 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/55">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              B2B marketing exchange
            </span>
            <span>Remote-first</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-5 px-6 text-center">
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-[12px] tracking-[0.02em] text-cream/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
            >
              <span className="relative h-[7px] w-[7px] rounded-full bg-lime">
                <span className="absolute inset-0 animate-ping rounded-full bg-lime/70" />
              </span>
              You promote me · I promote you
            </motion.span>

            <h1 className="font-display text-[clamp(3.5rem,8.4vw,8.25rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
              <span className="relative inline-block overflow-hidden px-[0.1em] pb-[0.04em] text-ink">
                <motion.span
                  className="absolute inset-x-0 top-[0.1em] bottom-0 -z-10 rounded-[0.14em] bg-lime"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
                  style={{ transformOrigin: 'left center' }}
                />
                <motion.span
                  className="relative inline-block"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0 0 0)' }}
                  transition={{ delay: 0.7, duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
                >
                  PromoPact
                </motion.span>
              </span>
            </h1>
          </div>

          <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3 px-6">
            <div className="text-center">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/55">
                Partners reached
              </div>
              <div className="font-display mt-1 text-3xl font-semibold tracking-[-0.04em]">
                0 <span className="text-lime">people</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/70">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Exchanging the right attention
            </div>
            <button
              type="button"
              className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/40"
            >
              Click or press Esc to skip
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, UserPlus } from 'lucide-react'
import { FancyButton } from './ui/FancyButton'

const HERO_IMG =
  'https://framerusercontent.com/images/0OweuTthx3Dz38pzze75lZw78M.webp?scale-down-to=2048'

const line1 = ['Stop buying attention.']
const line2 = [
  { word: 'Start', accent: false },
  { word: 'exchanging', accent: true },
  { word: 'it!', accent: true },
]

const chips = [
  { id: 1, label: 'New partner match', badge: '★', x: '18%', y: '36%' },
  { id: 2, label: '“B2B growth tool”', badge: '#1', x: '78%', y: '28%' },
  { id: 3, label: '12 leads today', badge: '●', x: '72%', y: '68%' },
]

function RollingCount({ value }: { value: number }) {
  const formatted = useMemo(() => value.toLocaleString('en-US'), [value])
  const chars = formatted.split('')

  return (
    <span className="rwh-roll inline-flex font-variant-numeric tabular-nums" aria-label={formatted}>
      {chars.map((ch, i) =>
        ch === ',' ? (
          <span key={`c-${i}`} aria-hidden>
            ,
          </span>
        ) : (
          <span key={`${i}-${ch}`} className="relative inline-block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={{ y: '-90%' }}
              animate={{ y: `-${Number(ch) * 10}%` }}
              transition={{ duration: 0.9, delay: 0.8 + i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <i key={n} className="not-italic leading-none">
                  {n}
                </i>
              ))}
            </motion.span>
          </span>
        ),
      )}
    </span>
  )
}

export function Hero() {
  const [ready, setReady] = useState(false)
  const [count, setCount] = useState(1_284_300)

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 40)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 7) + 1)
    }, 2200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] overflow-hidden bg-ink text-cream">
      {/* background — matches Framer .rwh-img filters */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={HERO_IMG}
          alt=""
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: 'grayscale(1) brightness(0.62) contrast(1.05)' }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 46% at 50% 50%, color-mix(in srgb, #08090a 52%, transparent), transparent 72%), linear-gradient(180deg, color-mix(in srgb, #08090a 55%, transparent) 0%, transparent 18%)',
          }}
        />
      </div>

      {/* top-right mono hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="absolute top-24 right-6 z-20 hidden items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.12em] text-cream/80 md:flex lg:right-10"
      >
        You promote me · I promote you
        <span className="relative h-3.5 w-3.5 rounded-full shadow-[inset_0_0_0_1.5px_#d4ff3a]">
          <span className="absolute inset-[3px] rounded-full bg-lime" />
        </span>
      </motion.p>

      {/* floating map chips */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        {chips.map((chip, i) => (
          <motion.span
            key={chip.id}
            initial={{ opacity: 0, scale: 0.4, y: -40 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{
              delay: 1.35 + i * 0.18,
              duration: 0.55,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="absolute hidden -translate-x-1/2 -translate-y-[calc(100%+18px)] items-center gap-2.5 rounded-full bg-cream py-[7px] pr-[13px] pl-[7px] text-[12px] whitespace-nowrap text-ink shadow-[0_14px_34px_-12px_rgba(0,0,0,.6)] md:inline-flex"
            style={{ left: chip.x, top: chip.y }}
          >
            <i className="absolute -top-[3px] -right-[3px] h-2.5 w-2.5 rounded-full bg-[#FF3E88] shadow-[0_0_0_2px_#eeeee8]" />
            <b className="font-display grid h-[26px] min-w-[26px] place-items-center rounded-full bg-lime px-1.5 text-[12px] font-bold text-ink">
              {chip.badge}
            </b>
            <span>{chip.label}</span>
            <span className="absolute bottom-[-16px] left-1/2 h-3.5 w-[1.5px] -translate-x-1/2 bg-cream/80" />
          </motion.span>
        ))}
      </div>

      {/* centered copy */}
      <div className="absolute inset-0 z-[3] grid place-items-center px-6 pb-[180px] pt-[110px]">
        <div className="flex max-w-[1100px] flex-col items-center gap-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-flex items-center gap-2.5 rounded-full bg-ink/45 px-3.5 py-2 font-mono text-[12px] tracking-[0.04em] text-cream shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)] backdrop-blur-[12px]"
          >
            <span className="relative h-[7px] w-[7px] rounded-full bg-lime">
              <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-60" />
            </span>
            Early access · 12 spots left
          </motion.p>

          <h1
            className="font-display m-0 text-[clamp(2.5rem,6.2vw,6.25rem)] leading-[0.92] font-semibold tracking-[-0.05em]"
            style={{ textShadow: '0 2px 40px color-mix(in srgb, #08090a 45%, transparent)' }}
            aria-label="Stop buying attention. Start exchanging it!"
          >
            <span className="block overflow-hidden whitespace-nowrap pb-1">
              {line1.map((word, i) => (
                <span key={word} className="mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.26 + i * 0.07,
                      duration: 1.1,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block overflow-hidden whitespace-nowrap">
              {line2.map((item, i) => (
                <span
                  key={item.word}
                  className="mr-[0.18em] inline-block overflow-hidden align-bottom last:mr-0"
                >
                  <motion.span
                    className={`relative inline-block px-[0.08em] ${
                      item.accent ? 'text-ink' : ''
                    }`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.54 + i * 0.07,
                      duration: 1.1,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                  >
                    {item.accent ? (
                      <motion.span
                        className="absolute inset-x-0 top-[0.12em] bottom-[0.02em] -z-10 rounded-[0.16em] bg-lime"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          delay: 0.95 + i * 0.07,
                          duration: 0.9,
                          ease: [0.7, 0, 0.2, 1],
                        }}
                        style={{ transformOrigin: 'left center' }}
                      />
                    ) : null}
                    {item.word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8 }}
            className="m-0 max-w-[520px] text-[15px] leading-[1.45] text-cream/85 md:text-[16px]"
            style={{ textShadow: '0 1px 18px color-mix(in srgb, #08090a 70%, transparent)' }}
          >
            An AI-powered B2B marketing exchange platform where companies collaborate to promote
            each other and grow organically without spending on ads.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.75 }}
            className="mt-1.5 flex w-full max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row"
          >
            <FancyButton href="#cta" variant="solid" icon={<UserPlus className="h-4 w-4" />}>
              Let's join us
            </FancyButton>
            <FancyButton href="#how" variant="ghost" icon={<ArrowUpRight className="h-4 w-4" />}>
              See how it works
            </FancyButton>
          </motion.div>
        </div>
      </div>

      {/* bottom strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 z-[4] mx-auto grid max-w-[calc(min(1520px,92vw)+3rem)] grid-cols-1 items-end gap-4 px-6 pb-7 md:grid-cols-[1fr_auto_1fr] md:gap-6 md:pb-9"
      >
        <div>
          <p className="mb-1.5 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-cream/80">
            <i className="rwh-live-dot inline-block h-[7px] w-[7px] rounded-full bg-lime" />
            Partners reached via exchanges this month
          </p>
          <p className="font-display m-0 text-[clamp(2.125rem,3.2vw,3.25rem)] leading-none font-semibold tracking-[-0.04em]">
            <RollingCount value={count} />
          </p>
        </div>

        <ul className="hidden list-none gap-1.5 p-0 md:flex">
          {['LinkedIn', 'Instagram', 'Reddit', 'X', 'Product Hunt'].map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-cream/75"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="hidden text-right md:block">
          <div className="font-mono text-[12px] tracking-[0.02em] text-cream/80">
            <span className="text-lime">★★★★★</span> 4.9 · 126 reviews
          </div>
          <div className="mt-1 font-mono text-[12px] text-cream/55">140+ brands growing together</div>
        </div>
      </motion.div>
    </section>
  )
}

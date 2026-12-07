type LogoProps = {
  variant?: 'light' | 'dark'
  className?: string
}

export function Logo({ variant = 'light', className = '' }: LogoProps) {
  const text = variant === 'light' ? 'text-cream' : 'text-ink'

  return (
    <a href="#top" className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-lime">
        <span className="absolute h-2 w-2 rounded-full bg-ink" />
        <span className="absolute inset-[5px] rounded-full border border-ink/70" />
        <span className="absolute inset-[2px] rounded-full border border-ink/35" />
      </span>
      <span className={`font-display text-[17px] font-semibold tracking-[-0.02em] ${text}`}>
        PromoPact
      </span>
    </a>
  )
}

import type { ReactNode } from 'react'

type PillButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'lime' | 'dark' | 'glass' | 'outline'
  icon?: ReactNode
  className?: string
  onClick?: () => void
}

export function PillButton({
  children,
  href = '#',
  variant = 'lime',
  icon,
  className = '',
  onClick,
}: PillButtonProps) {
  const styles = {
    lime: 'bg-lime text-ink hover:bg-lime-dim',
    dark: 'bg-ink text-cream hover:bg-ink-soft',
    glass:
      'bg-white/15 text-cream backdrop-blur-md border border-white/20 hover:bg-white/25',
    outline:
      'bg-transparent text-ink border border-ink/15 hover:border-ink/40 hover:bg-white/40',
  }[variant]

  const Comp = href ? 'a' : 'button'

  return (
    <Comp
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-between gap-4 rounded-full px-5 py-3 text-[15px] font-medium transition ${styles} ${className}`}
    >
      <span>{children}</span>
      {icon ? (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-lime transition group-hover:scale-105">
          {icon}
        </span>
      ) : null}
    </Comp>
  )
}

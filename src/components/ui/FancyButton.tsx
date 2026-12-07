import type { ReactNode } from 'react'

type FancyButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'solid' | 'ghost' | 'quiet'
  icon?: ReactNode
  className?: string
}

export function FancyButton({
  children,
  href = '#',
  variant = 'solid',
  icon,
  className = '',
}: FancyButtonProps) {
  const base =
    variant === 'quiet'
      ? 'min-h-11 bg-lime text-ink hover:bg-cream'
      : variant === 'ghost'
        ? 'min-h-14 border border-white/40 bg-white/15 text-cream backdrop-blur-md hover:bg-cream hover:text-ink'
        : 'min-h-14 bg-ink text-cream hover:text-ink'

  return (
    <a
      href={href}
      className={`group relative inline-flex items-center overflow-hidden rounded-full px-1 text-[14px] font-semibold tracking-[-0.005em] transition ${base} ${className}`}
    >
      {variant === 'solid' ? (
        <span className="pointer-events-none absolute inset-0 origin-right scale-x-0 bg-lime transition duration-500 ease-out group-hover:scale-x-100" />
      ) : null}
      <span className="relative z-10 flex w-full items-center justify-between gap-4 py-2 pl-6 pr-2">
        <span className="relative h-[1.2em] overflow-hidden">
          <span className="block transition duration-300 group-hover:-translate-y-full">
            {children}
          </span>
          <span className="absolute inset-x-0 top-full block transition duration-300 group-hover:-translate-y-full">
            {children}
          </span>
        </span>
        {icon ? (
          <span
            className={`relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-[10px] transition ${
              variant === 'ghost'
                ? 'bg-white/20 text-cream group-hover:bg-ink group-hover:text-cream'
                : variant === 'quiet'
                  ? 'bg-ink text-lime'
                  : 'bg-lime text-ink group-hover:bg-ink group-hover:text-lime'
            }`}
          >
            <span className="transition duration-300 group-hover:translate-x-[160%] group-hover:-translate-y-[160%]">
              {icon}
            </span>
            <span className="absolute transition duration-300 translate-x-[-160%] translate-y-[160%] group-hover:translate-x-0 group-hover:translate-y-0">
              {icon}
            </span>
          </span>
        ) : null}
      </span>
    </a>
  )
}

type SectionLabelProps = {
  index: string
  label: string
  dark?: boolean
}

export function SectionLabel({ index, label, dark = false }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${
        dark ? 'border-line-dark bg-white/5 text-cream' : 'border-line bg-white/50 text-ink'
      }`}
    >
      <span className="h-2 w-2 rounded-[2px] bg-lime" />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
        ({index}) {label}
      </span>
    </div>
  )
}

interface QualitativeChipsProps {
  items: string[]
}

export function QualitativeChips({ items }: QualitativeChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => {
        const isGrowth = index < 3
        return (
          <span
            key={item}
            className={
              isGrowth
                ? 'rounded-full border border-emerald-100/35 bg-emerald-100/10 px-2.5 py-1 text-[10px] uppercase tracking-wide text-emerald-100/86'
                : 'rounded-full border border-amber-100/35 bg-amber-100/10 px-2.5 py-1 text-[10px] uppercase tracking-wide text-amber-100/86'
            }
          >
            {item}
          </span>
        )
      })}
    </div>
  )
}

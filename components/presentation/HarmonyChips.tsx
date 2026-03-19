interface HarmonyChipsProps {
  items: string[]
}

export function HarmonyChips({ items }: HarmonyChipsProps) {
  return (
    <div className="mx-auto flex max-w-xl flex-wrap items-center justify-center gap-2">
      {items.map((item, index) => (
        <div key={item} className="flex items-center gap-2">
          <span className="rounded-full border border-cyan-100/35 bg-cyan-100/10 px-3 py-1 text-[10px] uppercase tracking-[0.13em] text-cyan-100/86">
            {item}
          </span>
          {index < items.length - 1 && <span className="h-px w-6 bg-white/28" />}
        </div>
      ))}
    </div>
  )
}

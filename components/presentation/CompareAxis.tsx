interface CompareAxisProps {
  label?: string
  mode?: 'divider' | 'lane'
}

export function CompareAxis({ label = 'Trục so sánh', mode = 'divider' }: CompareAxisProps) {
  if (mode === 'lane') {
    return (
      <>
        <div className="pointer-events-none absolute left-0 top-1/2 z-[8] hidden h-px w-[calc(50%-4.75rem)] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/35 to-white/25 md:block" />
        <div className="pointer-events-none absolute right-0 top-1/2 z-[8] hidden h-px w-[calc(50%-4.75rem)] -translate-y-1/2 bg-gradient-to-l from-transparent via-white/35 to-white/25 md:block" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[35] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/42 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white/94 shadow-[0_6px_20px_rgba(0,0,0,0.5)] backdrop-blur-sm md:block">
          {label}
        </div>
      </>
    )
  }

  return (
    <div className="pointer-events-none absolute left-1/2 top-3 z-[8] hidden h-[calc(100%-1.5rem)] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/35 to-transparent md:block" />
  )
}

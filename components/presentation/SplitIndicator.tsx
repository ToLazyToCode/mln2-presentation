import { GlassCard } from './GlassCard'

interface SplitIndicatorProps {
  leftLabel: string
  rightLabel: string
}

export function SplitIndicator({ leftLabel, rightLabel }: SplitIndicatorProps) {
  return (
    <GlassCard className="max-w-xl bg-black/30 px-3.5 py-2.5">
      <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.15em] text-white/72">
        <span className="rounded-full border border-emerald-200/45 bg-emerald-200/12 px-2 py-0.5 text-emerald-100/90">
          {leftLabel}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-emerald-200/45 to-rose-200/45" />
        <span className="rounded-full border border-rose-200/45 bg-rose-200/12 px-2 py-0.5 text-rose-100/90">
          {rightLabel}
        </span>
      </div>
    </GlassCard>
  )
}

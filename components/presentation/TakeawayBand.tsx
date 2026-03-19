import { GlassCard } from './GlassCard'

interface TakeawayBandProps {
  title: string
  items: string[]
  columns?: 2 | 3
}

export function TakeawayBand({ title, items, columns = 2 }: TakeawayBandProps) {
  return (
    <GlassCard variant="band">
      <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-cyan-100/80">{title}</p>
      <div
        className={
          columns === 3
            ? 'grid gap-2 text-[clamp(0.88rem,0.98vw,0.95rem)] leading-[1.4] text-white/84 md:grid-cols-3'
            : 'grid gap-2 text-[clamp(0.88rem,0.98vw,0.95rem)] leading-[1.4] text-white/84 md:grid-cols-2'
        }
      >
        {items.map((item) => (
          <p key={item} className="flex gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="text-cyan-200/80">•</span>
            <span>{item}</span>
          </p>
        ))}
      </div>
    </GlassCard>
  )
}

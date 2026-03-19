import { GlassCard } from './GlassCard'

interface RoadmapCardsProps {
  items: string[]
}

export function RoadmapCards({ items }: RoadmapCardsProps) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <div className="pointer-events-none absolute left-4 top-3 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-cyan-100/45 via-white/30 to-cyan-100/45" />
      <div className="space-y-2.5">
        {items.map((item, index) => (
          <GlassCard key={item} className="relative pl-12">
            <span className="absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-100/45 bg-cyan-100/14 text-[11px] font-serif text-cyan-100/92">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="text-[clamp(0.9rem,1vw,0.96rem)] leading-[1.42] text-white/84">{item}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

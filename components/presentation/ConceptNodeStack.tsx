import { GlassCard } from './GlassCard'

interface ConceptNode {
  label: string
  description: string
}

interface ConceptNodeStackProps {
  nodes: ConceptNode[]
}

export function ConceptNodeStack({ nodes }: ConceptNodeStackProps) {
  return (
    <div className="relative flex flex-col gap-3">
      <div className="pointer-events-none absolute left-1/2 top-[68px] hidden h-[calc(100%-136px)] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-100/40 via-white/28 to-cyan-100/40 md:block" />
      {nodes.map((node, index) => (
        <GlassCard key={node.label} className="relative">
          <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-100/82">Nút {String(index + 1).padStart(2, '0')}</p>
          <h3 className="mt-1 text-[clamp(0.96rem,1.05vw,1.01rem)] font-serif text-white">{node.label}</h3>
          <p className="mt-1 text-[clamp(0.84rem,0.93vw,0.9rem)] leading-[1.35] text-white/84">{node.description}</p>
        </GlassCard>
      ))}
    </div>
  )
}

import { GlassCard } from './GlassCard'

interface GovernanceRole {
  title: string
  details: string[]
}

interface GovernanceGridProps {
  roles: GovernanceRole[]
}

export function GovernanceGrid({ roles }: GovernanceGridProps) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-0 z-[6] hidden md:block">
        <div className="absolute left-1/2 top-1/2 h-px w-[26%] -translate-x-[108%] -translate-y-14 rotate-[24deg] bg-white/24" />
        <div className="absolute left-1/2 top-1/2 h-px w-[26%] translate-x-[8%] -translate-y-14 -rotate-[24deg] bg-white/24" />
        <div className="absolute left-1/2 top-1/2 h-px w-[26%] -translate-x-[108%] translate-y-14 -rotate-[24deg] bg-white/24" />
        <div className="absolute left-1/2 top-1/2 h-px w-[26%] translate-x-[8%] translate-y-14 rotate-[24deg] bg-white/24" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[8] hidden h-9 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/72 shadow-[0_8px_22px_rgba(0,0,0,0.55)] md:block" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[35] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-100/45 bg-black/76 px-3.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan-50/96 shadow-[0_8px_26px_rgba(0,0,0,0.6)] backdrop-blur-sm md:block">
        Nhà nước
      </div>
      <div className="relative z-20 grid gap-3 md:grid-cols-2 md:gap-x-4 md:gap-y-12">
        {roles.map((role, index) => (
          <GlassCard key={role.title}>
            <p className="text-[11px] uppercase tracking-[0.15em] text-cyan-50/92">
              Trụ cột {index + 1}
            </p>
            <h3 className="mt-1 text-[clamp(0.98rem,1.13vw,1.06rem)] font-serif text-white">{role.title}</h3>
            <ul className="mt-2 space-y-1.5 text-[clamp(0.88rem,0.97vw,0.94rem)] leading-[1.4] text-white/84">
              {role.details.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-cyan-200/80">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type GlassCardVariant = 'primary' | 'secondary' | 'band' | 'chip'

interface GlassCardProps {
  children: ReactNode
  variant?: GlassCardVariant
  className?: string
}

const glassCardVariants: Record<GlassCardVariant, string> = {
  primary: 'border-white/24 bg-black/40 text-white/84',
  secondary: 'border-cyan-100/26 bg-cyan-100/10 text-cyan-50',
  band: 'border-white/22 bg-black/34 text-white/84',
  chip: 'border-white/24 bg-white/[0.06] text-white/88',
}

export function GlassCard({ children, variant = 'primary', className }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-[2px]',
        glassCardVariants[variant],
        className
      )}
    >
      {children}
    </div>
  )
}

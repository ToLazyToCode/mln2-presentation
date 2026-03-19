import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  chapter: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  titleClassName?: string
  eyebrowClassName?: string
}

export function SectionHeader({
  chapter,
  title,
  subtitle,
  align = 'left',
  titleClassName,
  eyebrowClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn('space-y-2', align === 'center' ? 'text-center' : 'text-left')}>
      <p
        className={cn(
          'text-[11px] font-serif uppercase tracking-[0.2em] text-cyan-100/84',
          eyebrowClassName
        )}
      >
        {chapter}
      </p>
      <h2
        className={cn(
          'text-[clamp(1.95rem,4.25vw,3.5rem)] font-serif font-light leading-[1.08] text-white',
          titleClassName
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-3xl text-[clamp(0.92rem,1.06vw,0.98rem)] leading-[1.45] text-white/80">{subtitle}</p>
      )}
    </div>
  )
}

import { cn } from '@/lib/utils'

interface SectionWatermarkProps {
  value: string
  className?: string
}

export function SectionWatermark({ value, className }: SectionWatermarkProps) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute right-[15rem] top-1/2 z-[1] hidden -translate-y-1/2 select-none font-serif text-[clamp(6rem,13vw,10rem)] font-light tracking-wider text-white/[0.07] xl:block',
        className
      )}
    >
      {value}
    </div>
  )
}

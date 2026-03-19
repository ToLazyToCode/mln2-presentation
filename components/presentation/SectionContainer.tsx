import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionContainerProps {
  children: ReactNode
  className?: string
}

export function SectionContainer({ children, className }: SectionContainerProps) {
  return (
    <div
      className={cn(
        'relative z-10 mx-auto flex h-full w-full max-w-[1320px] px-6 py-[clamp(1.15rem,3.3vh,2.8rem)] sm:px-10 lg:px-14 xl:pr-72',
        className
      )}
    >
      {children}
    </div>
  )
}

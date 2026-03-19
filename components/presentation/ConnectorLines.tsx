import { cn } from '@/lib/utils'

interface ConnectorLinesProps {
  lines: Array<{ className: string }>
}

export function ConnectorLines({ lines }: ConnectorLinesProps) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {lines.map((line, index) => (
        <div key={index} className={cn('absolute bg-white/22', line.className)} />
      ))}
    </div>
  )
}

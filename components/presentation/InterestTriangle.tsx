interface InterestTriangleProps {
  labels: [string, string, string]
}

export function InterestTriangle({ labels }: InterestTriangleProps) {
  return (
    <div className="pointer-events-none relative hidden h-24 w-full items-center justify-center md:flex">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 140" preserveAspectRatio="none">
        <path d="M120 112 L300 20 L480 112 Z" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="1.4" />
      </svg>
      <div className="absolute left-[14%] top-[74%] -translate-y-1/2 rounded-full border border-cyan-100/30 bg-black/34 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-cyan-100/80">
        {labels[0]}
      </div>
      <div className="absolute left-1/2 top-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/26 bg-black/34 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-white/80">
        {labels[1]}
      </div>
      <div className="absolute right-[14%] top-[74%] -translate-y-1/2 rounded-full border border-emerald-100/30 bg-black/34 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-emerald-100/82">
        {labels[2]}
      </div>
    </div>
  )
}

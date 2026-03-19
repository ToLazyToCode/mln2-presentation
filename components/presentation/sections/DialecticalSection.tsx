'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  contradictionPoints,
  methodologyTakeaways,
  unityPoints,
} from '@/data/presentationSections'
import { CompareAxis } from '@/components/presentation/CompareAxis'
import { GlassCard } from '@/components/presentation/GlassCard'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'

interface DialecticalSectionProps {
  section: PresentationSectionMeta
}

export function DialecticalSection({ section }: DialecticalSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Quan hệ biện chứng giữa các lợi ích" />
      <SectionWatermark value={section.watermark} className="right-[5.5rem] text-white/[0.04]" />

      <SectionContainer className="items-center">
        <div className="w-full space-y-5 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-40 text-center"
          >
            <SectionHeader
              chapter={section.chapter}
              title={section.title}
              align="center"
              eyebrowClassName="text-cyan-50/96 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1 }}
            className="relative grid gap-5 md:grid-cols-2 md:gap-6"
          >
            <CompareAxis mode="divider" />

            <GlassCard className="relative z-20 border-cyan-100/24 bg-black/44">
              <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-50/92">Tính thống nhất</p>
              <ul className="mt-2 space-y-2 text-[clamp(0.88rem,0.98vw,0.95rem)] leading-[1.42] text-white/84">
                {unityPoints.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-cyan-200/80">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="relative z-20 border-amber-100/24 bg-black/44">
              <p className="text-[11px] uppercase tracking-[0.16em] text-amber-50/92">Tính mâu thuẫn</p>
              <ul className="mt-2 space-y-2 text-[clamp(0.88rem,0.98vw,0.95rem)] leading-[1.42] text-white/84">
                {contradictionPoints.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="text-amber-100/82">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.18 }}
            className="relative mx-auto h-12 w-full md:h-14"
          >
            <CompareAxis label="So sánh" mode="lane" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.24 }}
          >
            <GlassCard variant="band" className="relative z-30 border-white/28 bg-black/42">
              <p className="mb-2 text-center text-[11px] uppercase tracking-[0.18em] text-cyan-50/94 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                Ý nghĩa phương pháp luận
              </p>
              <div className="grid gap-2 text-[clamp(0.88rem,0.98vw,0.95rem)] leading-[1.42] text-white/85 md:grid-cols-3">
                {methodologyTakeaways.map((point, index) => (
                  <p key={point} className="rounded-lg border border-white/18 bg-white/[0.07] px-3 py-2">
                    <span className="mr-2 text-cyan-100/85">{String(index + 1).padStart(2, '0')}</span>
                    {point}
                  </p>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

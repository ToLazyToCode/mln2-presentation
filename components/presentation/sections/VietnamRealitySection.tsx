'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  growthDrivers,
  qualitativeChips,
  regulationChallenges,
} from '@/data/presentationSections'
import { GlassCard } from '@/components/presentation/GlassCard'
import { QualitativeChips } from '@/components/presentation/QualitativeChips'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'

interface VietnamRealitySectionProps {
  section: PresentationSectionMeta
}

export function VietnamRealitySection({ section }: VietnamRealitySectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Thực tiễn Việt Nam trong phát triển kinh tế" />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-center">
        <div className="w-full space-y-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <SectionHeader chapter={section.chapter} title={section.title} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.12 }}
            className="grid gap-4 md:grid-cols-2"
          >
            <GlassCard className="border-emerald-100/24 bg-black/42">
              <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-100/82">Động lực tăng trưởng</p>
              <ul className="mt-2 space-y-2 text-[clamp(0.89rem,0.99vw,0.95rem)] leading-[1.42] text-white/84">
                {growthDrivers.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-emerald-100/84">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="border-amber-100/24 bg-black/42">
              <p className="text-[11px] uppercase tracking-[0.16em] text-amber-100/82">Thách thức điều tiết</p>
              <ul className="mt-2 space-y-2 text-[clamp(0.89rem,0.99vw,0.95rem)] leading-[1.42] text-white/84">
                {regulationChallenges.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-amber-100/84">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.22 }}>
            <QualitativeChips items={qualitativeChips} />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

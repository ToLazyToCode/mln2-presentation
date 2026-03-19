'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  interestCards,
  interestRelations,
} from '@/data/presentationSections'
import { GlassCard } from '@/components/presentation/GlassCard'
import { InterestTriangle } from '@/components/presentation/InterestTriangle'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'
import { TakeawayBand } from '@/components/presentation/TakeawayBand'

interface InterestRelationsSectionProps {
  section: PresentationSectionMeta
}

export function InterestRelationsSection({ section }: InterestRelationsSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Các chủ thể lợi ích trong nền kinh tế" />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-center">
        <div className="w-full space-y-4">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <SectionHeader chapter={section.chapter} title={section.title} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid gap-3 md:grid-cols-3"
          >
            {interestCards.map((interest, index) => (
              <GlassCard key={interest.title}>
                <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-100/82">Khối {index + 1}</p>
                <h3 className="mt-1 text-[clamp(1rem,1.12vw,1.06rem)] font-serif text-white">{interest.title}</h3>
                <ul className="mt-2 space-y-1.5 text-[clamp(0.88rem,0.97vw,0.94rem)] leading-[1.4] text-white/82">
                  {interest.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-cyan-200/80">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </motion.div>

          <InterestTriangle labels={['Cá nhân', 'Tập thể', 'Xã hội']} />

          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.22 }}>
            <TakeawayBand title="Các quan hệ lợi ích chủ yếu" items={interestRelations} columns={2} />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

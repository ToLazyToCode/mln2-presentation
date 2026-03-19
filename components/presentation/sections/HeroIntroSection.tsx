'use client'

import { motion } from 'framer-motion'
import { PresentationSectionMeta, heroIntro, heroQuestion } from '@/data/presentationSections'
import { GlassCard } from '@/components/presentation/GlassCard'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'
import { SplitIndicator } from '@/components/presentation/SplitIndicator'

interface HeroIntroSectionProps {
  section: PresentationSectionMeta
}

export function HeroIntroSection({ section }: HeroIntroSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground
        src={section.image}
        alt="Bối cảnh xung đột lợi ích kinh tế"
        priority
        overlayClassName="from-black/72 via-black/44 to-black/32"
        maskClassName="from-black/52 via-black/16 to-black/34"
      />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-start pt-[clamp(3.7rem,11vh,6.2rem)]">
        <div className="max-w-3xl space-y-[clamp(0.85rem,2.1vh,1.55rem)]">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeader chapter={section.chapter} title={section.title} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.12 }}
            className="max-w-2xl text-[clamp(0.95rem,1.32vw,1.1rem)] leading-[1.5] text-white/83"
          >
            {heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
          >
            <GlassCard className="max-w-2xl border-cyan-100/30 bg-black/38">
              <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-cyan-100/88">Câu hỏi trung tâm</p>
              <p className="border-l border-cyan-100/35 pl-3 text-[clamp(0.92rem,1.14vw,1.02rem)] font-light italic leading-[1.5] text-cyan-50/96">
                {heroQuestion}
              </p>
            </GlassCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <SplitIndicator leftLabel="Động lực phát triển" rightLabel="Nguy cơ mâu thuẫn" />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

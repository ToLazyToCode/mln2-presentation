'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  conclusionQuote,
  conclusionSummary,
  harmonyChips,
} from '@/data/presentationSections'
import { GlassCard } from '@/components/presentation/GlassCard'
import { HarmonyChips } from '@/components/presentation/HarmonyChips'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'

interface ConclusionSectionProps {
  section: PresentationSectionMeta
}

export function ConclusionSection({ section }: ConclusionSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Tương lai phát triển bền vững" overlayClassName="from-black/60 via-black/38 to-black/44" maskClassName="from-black/38 via-transparent to-black/22" />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-center justify-center text-center">
        <div className="w-full max-w-4xl space-y-4">
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeader chapter={section.chapter} title={section.title} align="center" titleClassName="text-[clamp(2.25rem,5.3vw,4.5rem)] leading-[1.02]" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.12 }}>
            <GlassCard className="mx-auto max-w-3xl bg-black/34">
              <p className="text-[clamp(0.92rem,1.08vw,0.99rem)] leading-[1.45] text-white/85">{conclusionSummary}</p>
            </GlassCard>
          </motion.div>

          <HarmonyChips items={harmonyChips} />

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.22 }}>
            <GlassCard variant="secondary" className="mx-auto max-w-3xl px-5 py-4 text-[clamp(0.96rem,1.18vw,1.08rem)] font-light italic leading-[1.5]">
              {conclusionQuote}
            </GlassCard>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-1 text-[clamp(1rem,1.4vw,1.18rem)] font-serif font-light text-white/90"
          >
            Cảm ơn vì đã theo dõi.
          </motion.p>
        </div>
      </SectionContainer>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  conceptBullets,
  conceptNodes,
} from '@/data/presentationSections'
import { ConceptNodeStack } from '@/components/presentation/ConceptNodeStack'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'

interface ConceptSectionProps {
  section: PresentationSectionMeta
}

export function ConceptSection({ section }: ConceptSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Khái niệm lợi ích kinh tế" />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-center">
        <div className="grid w-full gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-7">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <SectionHeader chapter={section.chapter} title={section.title} />
            <ul className="max-w-2xl space-y-2.5 text-[clamp(0.9rem,1.1vw,1rem)] leading-[1.44] text-white/84">
              {conceptBullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="pt-1 text-cyan-200/80">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.72, delay: 0.12 }}
            className="self-center"
          >
            <ConceptNodeStack nodes={conceptNodes} />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

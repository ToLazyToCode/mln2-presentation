'use client'

import { motion } from 'framer-motion'
import {
  PresentationSectionMeta,
  solutions,
  solutionsTakeaway,
} from '@/data/presentationSections'
import { RoadmapCards } from '@/components/presentation/RoadmapCards'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'
import { TakeawayBand } from '@/components/presentation/TakeawayBand'

interface SolutionsSectionProps {
  section: PresentationSectionMeta
}

export function SolutionsSection({ section }: SolutionsSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Giải pháp chính sách và hành động" />
      <SectionWatermark value={section.watermark} />

      <SectionContainer className="items-center">
        <div className="w-full space-y-4">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <SectionHeader chapter={section.chapter} title={section.title} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.74, delay: 0.1 }}>
            <RoadmapCards items={solutions} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
          >
            <TakeawayBand title="Trọng tâm triển khai" items={[solutionsTakeaway]} columns={2} />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

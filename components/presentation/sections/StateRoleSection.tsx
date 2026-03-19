'use client'

import { motion } from 'framer-motion'
import { PresentationSectionMeta, governanceRoles } from '@/data/presentationSections'
import { GovernanceGrid } from '@/components/presentation/GovernanceGrid'
import { SectionBackground } from '@/components/presentation/SectionBackground'
import { SectionContainer } from '@/components/presentation/SectionContainer'
import { SectionHeader } from '@/components/presentation/SectionHeader'
import { SectionWatermark } from '@/components/presentation/SectionWatermark'

interface StateRoleSectionProps {
  section: PresentationSectionMeta
}

export function StateRoleSection({ section }: StateRoleSectionProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <SectionBackground src={section.image} alt="Vai trò điều tiết của Nhà nước" />
      <SectionWatermark value={section.watermark} className="right-[5.5rem] text-white/[0.04]" />

      <SectionContainer className="items-center">
        <div className="w-full space-y-5 md:space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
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
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative z-20 pt-1"
          >
            <GovernanceGrid roles={governanceRoles} />
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  )
}

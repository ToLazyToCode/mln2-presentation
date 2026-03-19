'use client'

import { ComponentType } from 'react'
import { PresentationShell } from '@/components/presentation/PresentationShell'
import { ConceptSection } from '@/components/presentation/sections/ConceptSection'
import { ConclusionSection } from '@/components/presentation/sections/ConclusionSection'
import { DialecticalSection } from '@/components/presentation/sections/DialecticalSection'
import { HeroIntroSection } from '@/components/presentation/sections/HeroIntroSection'
import { InterestRelationsSection } from '@/components/presentation/sections/InterestRelationsSection'
import { SolutionsSection } from '@/components/presentation/sections/SolutionsSection'
import { StateRoleSection } from '@/components/presentation/sections/StateRoleSection'
import { VietnamRealitySection } from '@/components/presentation/sections/VietnamRealitySection'
import {
  presentationSections,
  PresentationSectionMeta,
  SectionId,
} from '@/data/presentationSections'

type SectionComponent = ComponentType<{ section: PresentationSectionMeta }>

const sectionComponents: Record<SectionId, SectionComponent> = {
  hero: HeroIntroSection,
  introduction: ConceptSection,
  objectives: InterestRelationsSection,
  methodology: DialecticalSection,
  findings: StateRoleSection,
  insights: VietnamRealitySection,
  recommendations: SolutionsSection,
  conclusion: ConclusionSection,
}

export function PresentationClient() {
  return (
    <PresentationShell
      sections={presentationSections}
      renderSection={(section) => {
        const SectionComponent = sectionComponents[section.id]
        return <SectionComponent section={section} />
      }}
    />
  )
}

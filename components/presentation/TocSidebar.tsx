'use client'

import { motion } from 'framer-motion'
import { PresentationSectionMeta } from '@/data/presentationSections'

interface TocSidebarProps {
  sections: PresentationSectionMeta[]
  currentSection: number
  onSectionSelect: (index: number) => void
}

export function TocSidebar({ sections, currentSection, onSectionSelect }: TocSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.75, ease: 'easeOut', delay: 0.2 }}
      className="pointer-events-none fixed right-0 top-0 z-40 flex h-screen w-64 items-center justify-end pr-6"
    >
      <motion.div
        className="pointer-events-auto relative overflow-hidden rounded-2xl border border-white/20 bg-black/28 px-4 py-6 backdrop-blur-md md:px-5"
        whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.38)' }}
        transition={{ duration: 0.25 }}
      >
        <div className="mb-3 border-b border-white/20 pb-3 text-right">
          <p className="text-[11px] font-serif uppercase tracking-[0.18em] text-white/65">Nội dung</p>
        </div>

        <nav className="space-y-1.5">
          {sections.map((section, index) => {
            const isActive = currentSection === index
            const isPassed = index < currentSection

            return (
              <motion.button
                key={section.id}
                onClick={() => onSectionSelect(index)}
                className="group relative block w-full overflow-hidden rounded-lg px-2.5 py-1.5 text-right"
                whileHover={{ x: -3 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scaleX: isActive ? 1 : 0.75,
                  }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="absolute inset-0 origin-right rounded-lg bg-gradient-to-l from-cyan-300/16 via-cyan-200/10 to-transparent"
                />

                <div className="relative flex items-center justify-end gap-2.5">
                  <span
                    className={`text-[11px] font-serif tracking-wide ${
                      isActive ? 'text-cyan-100' : isPassed ? 'text-white/55' : 'text-white/45'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[13px] font-serif transition-colors duration-200 ${
                      isActive ? 'text-white font-medium' : 'text-white/65 group-hover:text-white/82'
                    }`}
                  >
                    {section.label}
                  </span>
                </div>

                {isActive && (
                  <motion.div
                    layoutId="toc-dot"
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan-200"
                  />
                )}
              </motion.button>
            )
          })}
        </nav>
      </motion.div>
    </motion.div>
  )
}

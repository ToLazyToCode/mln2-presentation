'use client'

import { ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { PresentationSectionMeta } from '@/data/presentationSections'
import { TocSidebar } from './TocSidebar'

interface PresentationShellProps {
  sections: PresentationSectionMeta[]
  renderSection: (section: PresentationSectionMeta, index: number) => ReactNode
}

const SCROLL_LOCK_MS = 800
const WHEEL_DELTA_THRESHOLD = 24

export function PresentationShell({ sections, renderSection }: PresentationShellProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lockTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isLockedRef = useRef(false)
  const currentSectionRef = useRef(0)
  const [currentSection, setCurrentSection] = useState(0)
  const totalSections = sections.length

  const clampSectionIndex = useCallback(
    (index: number) => Math.max(0, Math.min(index, totalSections - 1)),
    [totalSections]
  )

  const clearLockTimeout = useCallback(() => {
    if (lockTimeoutRef.current) {
      clearTimeout(lockTimeoutRef.current)
      lockTimeoutRef.current = null
    }
  }, [])

  const syncCurrentSection = useCallback(
    (nextIndex: number) => {
      const clampedIndex = clampSectionIndex(nextIndex)
      currentSectionRef.current = clampedIndex
      setCurrentSection((previous) => (previous === clampedIndex ? previous : clampedIndex))
    },
    [clampSectionIndex]
  )

  const releaseScrollLock = useCallback(() => {
    isLockedRef.current = false
    clearLockTimeout()
  }, [clearLockTimeout])

  const startScrollLock = useCallback(() => {
    isLockedRef.current = true
    clearLockTimeout()
    lockTimeoutRef.current = setTimeout(() => {
      isLockedRef.current = false
      lockTimeoutRef.current = null
    }, SCROLL_LOCK_MS)
  }, [clearLockTimeout])

  const scrollToSection = useCallback(
    (index: number, behavior: ScrollBehavior = 'smooth') => {
      const container = containerRef.current
      if (!container) return

      const clampedIndex = clampSectionIndex(index)
      container.scrollTo({ top: clampedIndex * container.clientHeight, behavior })
      syncCurrentSection(clampedIndex)
    },
    [clampSectionIndex, syncCurrentSection]
  )

  const navigateToSection = useCallback(
    (index: number) => {
      if (isLockedRef.current) return
      const nextIndex = clampSectionIndex(index)
      if (nextIndex === currentSectionRef.current) return

      startScrollLock()
      scrollToSection(nextIndex, 'smooth')
    },
    [clampSectionIndex, scrollToSection, startScrollLock]
  )

  const navigateByDirection = useCallback(
    (direction: 1 | -1) => {
      navigateToSection(currentSectionRef.current + direction)
    },
    [navigateToSection]
  )

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      event.preventDefault()
      if (isLockedRef.current) return
      const normalizedDeltaY =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY
      if (Math.abs(normalizedDeltaY) < WHEEL_DELTA_THRESHOLD) return
      navigateByDirection(normalizedDeltaY > 0 ? 1 : -1)
    },
    [navigateByDirection]
  )

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      let direction: 1 | -1 | 0 = 0
      if (
        event.key === 'ArrowDown' ||
        event.key === 'PageDown' ||
        event.key === ' ' ||
        event.code === 'Space'
      ) {
        direction = 1
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        direction = -1
      }

      if (direction === 0) return
      event.preventDefault()
      if (isLockedRef.current) return
      navigateByDirection(direction)
    },
    [navigateByDirection]
  )

  const handleContainerScroll = useCallback(() => {
    const container = containerRef.current
    if (!container || container.clientHeight <= 0) return
    const nextIndex = clampSectionIndex(Math.round(container.scrollTop / container.clientHeight))
    if (nextIndex !== currentSectionRef.current) {
      syncCurrentSection(nextIndex)
    }
  }, [clampSectionIndex, syncCurrentSection])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.scrollTo({ top: 0, behavior: 'auto' })
    syncCurrentSection(0)

    container.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeyDown)
    container.addEventListener('scroll', handleContainerScroll, { passive: true })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
      container.removeEventListener('scroll', handleContainerScroll)
      releaseScrollLock()
    }
  }, [handleContainerScroll, handleKeyDown, handleWheel, releaseScrollLock, syncCurrentSection])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      <div ref={containerRef} className="relative h-screen w-full overflow-y-auto overflow-x-hidden">
        {sections.map((section, index) => (
          <div key={section.id}>{renderSection(section, index)}</div>
        ))}
      </div>

      <motion.div
        className="absolute bottom-6 left-6 rounded-xl border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-serif tracking-wide text-white/85 backdrop-blur-sm md:bottom-8 md:left-8 md:text-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        {String(currentSection + 1).padStart(2, '0')} / {String(totalSections).padStart(2, '0')}
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-xl border border-white/15 bg-black/30 px-3 py-1 text-[11px] tracking-wide text-white/65 backdrop-blur-sm md:block"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        LÊN / XUỐNG / SPACE / CHỌN MỤC
      </motion.div>

      <TocSidebar sections={sections} currentSection={currentSection} onSectionSelect={navigateToSection} />
    </div>
  )
}

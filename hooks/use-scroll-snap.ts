import { useEffect, useCallback, useRef } from 'react'

interface UseScrollSnapOptions {
  sections: number
  onSectionChange?: (section: number) => void
  snapThreshold?: number
}

export function useScrollSnap({
  sections,
  onSectionChange,
  snapThreshold = 0.6,
}: UseScrollSnapOptions) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isScrollingRef = useRef(false)
  const lastScrollTimeRef = useRef(0)

  const handleScroll = useCallback(
    (event: WheelEvent | KeyboardEvent) => {
      if (isScrollingRef.current) return

      const now = Date.now()
      if (now - lastScrollTimeRef.current < 600) return

      const container = containerRef.current
      if (!container) return

      const scrollDirection =
        event instanceof WheelEvent
          ? event.deltaY > 0
            ? 1
            : -1
          : event instanceof KeyboardEvent &&
              (event.key === 'ArrowDown' || event.key === ' ')
            ? 1
            : event instanceof KeyboardEvent && event.key === 'ArrowUp'
              ? -1
              : 0

      if (scrollDirection === 0) return

      event.preventDefault()

      const viewportHeight = window.innerHeight
      const currentScroll = container.scrollTop
      const currentSection = Math.round(currentScroll / viewportHeight)

      let nextSection = currentSection + scrollDirection
      nextSection = Math.max(0, Math.min(nextSection, sections - 1))

      isScrollingRef.current = true
      lastScrollTimeRef.current = now

      container.scrollTo({
        top: nextSection * viewportHeight,
        behavior: 'smooth',
      })

      setTimeout(() => {
        isScrollingRef.current = false
      }, 600)

      onSectionChange?.(nextSection)
    },
    [sections, onSectionChange]
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    container.addEventListener('wheel', handleScroll as EventListener, {
      passive: false,
    })
    window.addEventListener('keydown', handleScroll as EventListener)

    return () => {
      container.removeEventListener('wheel', handleScroll as EventListener)
      window.removeEventListener('keydown', handleScroll as EventListener)
    }
  }, [handleScroll])

  return containerRef
}

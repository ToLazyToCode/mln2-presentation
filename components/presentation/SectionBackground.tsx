'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionBackgroundProps {
  src: string
  alt: string
  priority?: boolean
  overlayClassName?: string
  maskClassName?: string
}

export function SectionBackground({
  src,
  alt,
  priority,
  overlayClassName,
  maskClassName,
}: SectionBackgroundProps) {
  return (
    <>
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.05, opacity: 0.82 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: 1.05, ease: 'easeOut' }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" priority={priority} />
      </motion.div>
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-r from-black/70 via-black/46 to-black/42',
          overlayClassName
        )}
      />
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-t from-black/46 via-transparent to-black/24',
          maskClassName
        )}
      />
    </>
  )
}

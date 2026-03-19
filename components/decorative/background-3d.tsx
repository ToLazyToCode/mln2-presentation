'use client'

import { motion } from 'framer-motion'

interface ParticleConfig {
  id: number
  startX: number
  startY: number
  startOpacity: number
  midX: number
  midY: number
  midOpacity: number
  duration: number
  delay: number
}

function seededValue(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

const PARTICLES: ParticleConfig[] = Array.from({ length: 20 }, (_, index) => {
  const seed = (index + 1) * 97

  return {
    id: index,
    startX: seededValue(seed) * 100,
    startY: seededValue(seed + 1) * 100,
    startOpacity: seededValue(seed + 2) * 0.5 + 0.2,
    midX: seededValue(seed + 3) * 100 + 10,
    midY: seededValue(seed + 4) * 100 - 20,
    midOpacity: seededValue(seed + 5) * 0.4 + 0.3,
    duration: 20 + seededValue(seed + 6) * 10,
    delay: seededValue(seed + 7) * 5,
  }
})

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-background pointer-events-none">
      {/* Floating ambient particles */}
      <FloatingParticles />

      {/* Subtle rotating accent rings */}
      <RotatingRings />

      {/* Ambient gradient accents */}
      <AmbientAccents />
    </div>
  )
}

function FloatingParticles() {
  return (
    <div className="absolute inset-0">
      {PARTICLES.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="absolute w-1 h-1 rounded-full bg-accent/30"
          initial={{
            x: particle.startX + '%',
            y: particle.startY + '%',
            opacity: particle.startOpacity,
          }}
          animate={{
            y: [
              particle.startY + '%',
              particle.midY + '%',
              particle.startY + '%',
            ],
            x: [
              particle.startX + '%',
              particle.midX + '%',
              particle.startX + '%',
            ],
            opacity: [particle.startOpacity, particle.midOpacity, particle.startOpacity],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}

function RotatingRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      {/* Large subtle ring */}
      <motion.div
        className="absolute w-96 h-96 border border-accent/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      {/* Medium ring - counter rotation */}
      <motion.div
        className="absolute w-72 h-72 border border-accent/15 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      {/* Small accent ring */}
      <motion.div
        className="absolute w-48 h-48 border border-accent/20 rounded-full"
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: 'linear' },
          scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
      />
    </div>
  )
}

function AmbientAccents() {
  return (
    <div className="absolute inset-0">
      {/* Top-right glow */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(76, 175, 202, 0.05)' }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom-left glow */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(76, 175, 202, 0.05)' }}
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Center subtle accent */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
        style={{ backgroundColor: 'rgba(76, 175, 202, 0.03)' }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

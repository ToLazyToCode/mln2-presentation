'use client'

import { motion } from 'framer-motion'

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient mesh background */}
      <svg
        className="absolute w-full h-full opacity-20"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02"
              numOctaves="4"
              result="noise"
              seed="2"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="50"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        <rect width="1000" height="1000" fill="url(#grad)" filter="url(#noise)" />

        <defs>
          <linearGradient
            id="grad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="rgb(69, 158, 201)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="rgb(200, 230, 201)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="rgb(69, 158, 201)" stopOpacity="0.08" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-primary/30 to-accent/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-gradient-to-r from-accent/20 to-primary/10 rounded-full blur-3xl"
        animate={{
          x: [0, -60, 80, 0],
          y: [0, 80, -50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          delay: 2,
        }}
      />
    </div>
  )
}

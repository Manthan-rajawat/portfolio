import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Fade + rise into view once, respecting reduced motion via CSS fallback. */
export default function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string
  title: ReactNode
  sub?: string
}) {
  return (
    <div className="mb-14 max-w-2xl">
      <Reveal>
        <div className="kicker mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-amber-glow" />
          {kicker}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg text-white/55">{sub}</p>
        </Reveal>
      )}
    </div>
  )
}

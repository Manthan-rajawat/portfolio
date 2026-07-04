import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { site } from '../data/site'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = reduced ? 200 : 1500
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / total, 1)
      setCount(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => setGone(true), 350)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink-950"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-center"
          >
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-amber-glow">
              {site.role}
            </div>
            <div className="mt-2 font-sans text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {site.name}
            </div>
          </motion.div>

          {/* progress bar */}
          <div className="relative h-px w-56 overflow-hidden bg-white/10">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-glow to-rose-glow"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="mt-4 font-mono text-5xl font-light tabular-nums text-white/90 sm:text-7xl">
            {String(count).padStart(3, '0')}
            <span className="text-lg text-white/40">%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

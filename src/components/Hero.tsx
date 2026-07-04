import { Suspense, lazy, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { site } from '../data/site'
import { marqueeSkills } from '../data/skills'
import { scrollToId } from '../lib/useSmoothScroll'
import { useReducedMotion } from '../lib/useReducedMotion'
import { useMagnetic } from '../lib/useMagnetic'

const HeroScene = lazy(() => import('../three/HeroScene'))

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % site.roles.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-block h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block text-gradient"
        >
          {site.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const ctaRef = useMagnetic<HTMLButtonElement>(0.4)

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* background grid + gradient wash */}
      <div className="grid-bg absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_30%,rgba(251,113,133,0.20),transparent),radial-gradient(ellipse_50%_40%_at_20%_70%,rgba(245,158,11,0.16),transparent)]" />

      {/* 3D scene layer */}
      <div className="absolute inset-0 md:left-[38%]">
        {reduced ? (
          <div className="flex h-full items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-tr from-amber-glow/40 to-rose-glow/40 blur-3xl" />
              <img
                src="/portrait-cutout.png"
                alt={site.name}
                className="max-h-[62vh] w-auto object-contain drop-shadow-[0_20px_60px_rgba(245,158,11,0.28)]"
              />
            </div>
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="flex h-full items-center justify-center">
                <img
                  src="/portrait-cutout.png"
                  alt={site.name}
                  className="max-h-[60vh] w-auto object-contain opacity-70"
                />
              </div>
            }
          >
            <HeroScene />
          </Suspense>
        )}
      </div>

      {/* readability scrim — keeps the headline crisp where it meets the portrait */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-ink-950 via-ink-950/70 to-transparent md:via-ink-950/40 md:to-transparent lg:via-transparent" />

      {/* text overlay */}
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="pointer-events-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/70 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available for opportunities · {site.location}
          </div>

          <h1 className="font-sans text-[13vw] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl">
            {site.firstName}
            <br />
            <span className="text-white/90">Singh</span>
          </h1>

          <div className="mt-4 font-sans text-2xl font-medium text-white/80 sm:text-4xl">
            <RotatingRole />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            {site.tagline}
          </p>

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
            <button
              ref={ctaRef}
              onClick={() => scrollToId('#projects')}
              className="glow-rose group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-glow to-rose-glow px-7 py-3.5 font-medium text-ink-950 transition hover:scale-[1.02]"
            >
              View my work
              <ArrowUpRight size={18} className="transition group-hover:rotate-45" />
            </button>
            <button
              onClick={() => scrollToId('#contact')}
              className="rounded-full border border-white/15 px-7 py-3.5 font-medium text-white/90 transition hover:border-white/40 hover:bg-white/5"
            >
              Get in touch
            </button>
            <div className="flex items-center gap-2">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-amber-glow/60 hover:text-white"
              >
                <Github size={18} />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-amber-glow/60 hover:text-white"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* skills marquee */}
      <div className="marquee absolute bottom-0 left-0 z-10 w-full overflow-hidden border-t border-white/5 bg-ink-950/40 py-4 backdrop-blur-sm">
        <div className="marquee-track">
          {[...marqueeSkills, ...marqueeSkills].map((s, idx) => (
            <span
              key={idx}
              className="mx-6 font-mono text-sm uppercase tracking-widest text-white/40"
            >
              {s} <span className="text-amber-glow">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollToId('#about')}
        className="pointer-events-auto absolute bottom-20 left-1/2 z-10 -translate-x-1/2 text-white/40 transition hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  )
}

import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from './useReducedMotion'

/**
 * Sets up Lenis smooth scrolling and exposes the instance globally so GSAP
 * ScrollTrigger (and anchor links) can stay in sync. Disabled under
 * prefers-reduced-motion.
 */
export function useSmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    // expose for anchor navigation
    ;(window as unknown as { lenis?: Lenis }).lenis = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      ;(window as unknown as { lenis?: Lenis }).lenis = undefined
    }
  }, [reduced])
}

/** Smoothly scroll to a selector, using Lenis when available. */
export function scrollToId(id: string) {
  const el = document.querySelector(id)
  if (!el) return
  const lenis = (window as unknown as { lenis?: Lenis }).lenis
  if (lenis) {
    lenis.scrollTo(el as HTMLElement, { offset: -20, duration: 1.3 })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

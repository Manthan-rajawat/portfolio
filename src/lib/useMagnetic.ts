import { useEffect, useRef } from 'react'

/**
 * Magnetic hover effect — the element eases toward the cursor while hovered.
 * Attach the returned ref to any element. No-op on touch devices.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return

    let raf = 0
    let x = 0
    let y = 0
    let tx = 0
    let ty = 0

    const animate = () => {
      x += (tx - x) * 0.15
      y += (ty - y) * 0.15
      el.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      tx = (e.clientX - cx) * strength
      ty = (e.clientY - cy) * strength
    }
    const onLeave = () => {
      tx = 0
      ty = 0
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  return ref
}

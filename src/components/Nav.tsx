import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { scrollToId } from '../lib/useSmoothScroll'
import { site } from '../data/site'

const links = [
  { label: 'About', id: '#about' },
  { label: 'Work', id: '#work' },
  { label: 'Skills', id: '#skills' },
  { label: 'Projects', id: '#projects' },
  { label: 'Contact', id: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => go('#top')}
          className={`rounded-full px-4 py-2 font-sans text-sm font-semibold tracking-tight text-white transition ${
            scrolled ? 'glass' : ''
          }`}
        >
          MSK<span className="text-amber-glow">.</span>
        </button>

        {/* desktop */}
        <nav
          className={`hidden items-center gap-1 rounded-full px-2 py-1.5 md:flex ${
            scrolled ? 'glass' : ''
          }`}
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="rounded-full px-4 py-1.5 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <a
          href={site.resumeUrl}
          download
          className="hidden rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 transition hover:border-amber-glow/60 hover:text-white md:inline-block"
        >
          Résumé
        </a>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="glass rounded-full p-2.5 text-white md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-5 mt-3 flex flex-col gap-1 rounded-2xl p-3 md:hidden glass"
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="rounded-xl px-4 py-3 text-left text-white/80 transition hover:bg-white/5"
            >
              {l.label}
            </button>
          ))}
          <a
            href={site.resumeUrl}
            download
            className="rounded-xl bg-gradient-to-r from-amber-glow/20 to-rose-glow/20 px-4 py-3 text-center text-white"
          >
            Download Résumé
          </a>
        </motion.nav>
      )}
    </motion.header>
  )
}

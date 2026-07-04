import { ArrowUp } from 'lucide-react'
import { site } from '../data/site'
import { scrollToId } from '../lib/useSmoothScroll'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <div className="font-sans text-lg font-semibold text-white">
            {site.name}
            <span className="text-amber-glow">.</span>
          </div>
          <p className="mt-1 text-sm text-white/40">
            {site.role} · {site.location}
          </p>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-white/40">
          <a href={site.socials.github} target="_blank" rel="noreferrer" className="transition hover:text-white">
            GitHub
          </a>
          <a href={site.socials.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`} className="transition hover:text-white">
            Email
          </a>
        </div>

        <button
          onClick={() => scrollToId('#top')}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-amber-glow/50 hover:text-white"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/5 pt-6 text-center font-mono text-xs text-white/30">
        Built with React · Three.js · Framer Motion — © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  )
}

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { projects, type Project } from '../data/projects'

const accentMap = {
  cyan: 'from-amber-glow/20',
  violet: 'from-rose-glow/20',
  teal: 'from-accent-gold/20',
} as const

const dotMap = {
  cyan: 'bg-amber-glow',
  violet: 'bg-rose-glow',
  teal: 'bg-accent-gold',
} as const

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 })

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / rect.width - 0.5)
    my.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className={`group relative overflow-hidden rounded-[28px] border border-white/8 bg-gradient-to-br ${accentMap[project.accent]} to-white/[0.02] p-8 sm:p-10`}
      >
        {/* glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

        <div style={{ transform: 'translateZ(40px)' }}>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                {project.labels.map((l) => (
                  <span
                    key={l}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${dotMap[project.accent]}`} />
                    {l}
                  </span>
                ))}
              </div>
              <h3 className="font-sans text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {project.name}
              </h3>
              <p className="mt-1 text-white/60">{project.subtitle}</p>
              {project.company && (
                <p className="mt-0.5 font-mono text-xs text-white/35">
                  {project.company}
                  {project.period ? ` · ${project.period}` : ''}
                </p>
              )}
            </div>
            <span className="rounded-full border border-white/10 p-3 text-white/50 transition group-hover:border-amber-glow/50 group-hover:text-white">
              <ArrowUpRight size={20} className="transition group-hover:rotate-45" />
            </span>
          </div>

          <p className="max-w-2xl leading-relaxed text-white/65">{project.description}</p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-white/60">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotMap[project.accent]}`} />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-white/60"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Selected Work"
        title={
          <>
            Products I've <span className="text-gradient">shipped</span>
          </>
        }
        sub="Real-time, AI-powered platforms — built and measured. Every number below shipped to production."
      />
      <div className="grid gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

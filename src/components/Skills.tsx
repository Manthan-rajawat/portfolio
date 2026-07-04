import { motion } from 'framer-motion'
import { SectionHeading } from './Reveal'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-32">
      <SectionHeading
        kicker="Toolkit"
        title={
          <>
            The stack behind <span className="text-gradient">the work</span>
          </>
        }
        sub="A full-stack toolkit with a frontend-first heart — React, TypeScript, and the real-time / AI layers that make products feel alive."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden rounded-3xl border p-6 transition-colors ${
              group.featured
                ? 'border-amber-glow/25 bg-gradient-to-b from-amber-glow/[0.06] to-transparent'
                : 'border-white/8 bg-white/[0.02] hover:border-white/20'
            }`}
          >
            {group.featured && (
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-glow/10 blur-2xl" />
            )}
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-sans text-lg font-semibold text-white">{group.title}</h3>
              {group.featured && (
                <span className="rounded-full border border-amber-glow/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-glow">
                  Core
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-sm text-white/75 transition group-hover:border-white/15"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

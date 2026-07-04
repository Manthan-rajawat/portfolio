import { motion } from 'framer-motion'
import { SectionHeading } from './Reveal'
import { timeline } from '../data/misc'

export default function ExperienceTimeline() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-32">
      <SectionHeading kicker="Journey" title="Experience & education" />

      <div className="relative ml-2 border-l border-white/10 pl-8 sm:ml-4 sm:pl-12">
        {/* animated gradient line */}
        <motion.div
          className="absolute left-[-1px] top-0 w-px bg-gradient-to-b from-amber-glow via-rose-glow to-transparent"
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />

        {timeline.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-14 last:mb-0"
          >
            {/* node */}
            <span className="absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-amber-glow bg-ink-950 sm:-left-[57px]" />

            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-wider text-amber-glow">
                {item.tag}
              </span>
              <span className="font-mono text-sm text-white/40">{item.period}</span>
            </div>
            <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
            <div className="mt-0.5 text-white/60">{item.org}</div>
            <ul className="mt-4 space-y-2">
              {item.points.map((p) => (
                <li key={p} className="flex gap-3 text-white/60">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-glow" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

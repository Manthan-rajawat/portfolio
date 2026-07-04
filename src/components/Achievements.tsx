import { motion } from 'framer-motion'
import { Crown, Trophy } from 'lucide-react'
import { SectionHeading } from './Reveal'
import { achievements } from '../data/misc'

const icons = { crown: Crown, trophy: Trophy }

export default function Achievements() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <SectionHeading kicker="Beyond Code" title="A competitive streak" />

      <div className="grid gap-5 sm:grid-cols-2">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon]
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex items-center gap-5 overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] p-7 transition hover:border-rose-glow/30"
            >
              <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-rose-glow/10 blur-2xl transition group-hover:bg-amber-glow/15" />
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-amber-glow/20 to-rose-glow/20 text-white">
                <Icon size={24} />
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-white">{a.title}</h3>
                  <span className="font-mono text-xs text-amber-glow">{a.year}</span>
                </div>
                <p className="mt-1 text-sm text-white/55">{a.detail}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

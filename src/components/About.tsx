import { motion } from 'framer-motion'
import Reveal, { SectionHeading } from './Reveal'
import StatCounter from './StatCounter'
import { stats, impact } from '../data/stats'
import { site } from '../data/site'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        kicker="About"
        title={
          <>
            Engineering <span className="text-gradient">real-time</span> products,
            <br className="hidden sm:block" /> end to end.
          </>
        }
      />

      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-white/70 sm:text-xl">{site.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {['Real-time systems', 'AI / LLM features', 'Frontend performance', 'Full-stack delivery'].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70"
                >
                  {t}
                </span>
              ),
            )}
          </div>

          {/* impact strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {impact.map((s) => (
              <StripStat key={s.label} value={s.value} prefix={s.prefix} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <StatCounter stat={s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StripStat({
  value,
  prefix,
  suffix,
  label,
}: {
  value: number
  prefix?: string
  suffix?: string
  label: string
}) {
  return (
    <div className="border-l border-white/10 pl-4">
      <div className="font-sans text-2xl font-bold text-white">
        {prefix}
        {value}
        <span className="text-amber-glow">{suffix}</span>
      </div>
      <div className="mt-1 text-xs text-white/45">{label}</div>
    </div>
  )
}

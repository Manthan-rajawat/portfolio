import { useCountUp } from '../lib/useCountUp'
import type { Stat } from '../data/stats'

export default function StatCounter({ stat }: { stat: Stat }) {
  const [ref, value] = useCountUp(stat.value, 1600, stat.decimals ?? 0)
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition hover:border-amber-glow/30">
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-amber-glow/10 blur-2xl transition group-hover:bg-rose-glow/20" />
      <div className="font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {stat.prefix}
        <span ref={ref} className="tabular-nums">
          {value}
        </span>
        <span className="text-gradient">{stat.suffix}</span>
      </div>
      <div className="mt-3 text-sm font-medium text-white/70">{stat.label}</div>
      {stat.sub && <div className="mt-0.5 font-mono text-xs text-white/40">{stat.sub}</div>}
    </div>
  )
}

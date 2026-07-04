export interface Stat {
  value: number
  suffix?: string
  prefix?: string
  decimals?: number
  label: string
  sub?: string
}

// Headline metrics — animated counters
export const stats: Stat[] = [
  { value: 400, suffix: 'ms', prefix: '<', label: 'Live guidance latency', sub: 'down from ~1.5s' },
  { value: 100, suffix: '+', label: 'Concurrent live sessions', sub: 'sub-second API' },
  { value: 60, suffix: '%', prefix: '−', label: 'Faster DB queries', sub: 'under load' },
  { value: 40, suffix: '%', prefix: '−', label: 'Lower infra cost', sub: 'per call' },
]

// Secondary stats for the "impact" strip
export const impact: Stat[] = [
  { value: 3, suffix: '+', label: 'Years experience' },
  { value: 35, suffix: '%', prefix: '−', label: 'Page load time' },
  { value: 25, suffix: '%', prefix: '−', label: 'Bundle size' },
  { value: 99, suffix: '%', prefix: '', label: 'Production uptime' },
]

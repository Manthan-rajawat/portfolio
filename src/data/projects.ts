export interface Project {
  id: string
  name: string
  subtitle: string
  company?: string
  period?: string
  description: string
  highlights: string[]
  tags: string[]
  labels: string[]
  accent: 'cyan' | 'violet' | 'teal'
}

export const projects: Project[] = [
  {
    id: 'salesviking',
    name: 'SalesViking',
    subtitle: 'AI Sales Enablement Platform',
    company: 'Vibencode Pvt. Ltd.',
    period: 'Mar 2023 – Present',
    description:
      'A real-time AI sales copilot delivering live contextual coaching to sales reps during ongoing calls. Contributed across the full stack — from the streaming in-call coaching UI to the low-latency backend pipeline powering it.',
    highlights: [
      'Drove live guidance latency from ~1.5s down to sub-400ms via end-to-end pipeline optimization & smart triggering',
      'Backend in Django + DRF supporting 100+ concurrent live sessions with sub-second API responses',
      'React + TypeScript in-call UI with real-time streaming updates and 99%+ production uptime',
      'Cut per-call infra cost ~40% through caching, selective processing & resource-aware scheduling',
    ],
    tags: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'WebRTC', 'WebSockets', 'SSE'],
    labels: ['Real-time', 'AI Copilot'],
    accent: 'cyan',
  },
  {
    id: 'qbyte',
    name: 'QByte.ai',
    subtitle: 'AI-Driven SaaS Platform',
    company: 'Vibencode Pvt. Ltd.',
    description:
      'An AI-driven SaaS platform where I directed frontend development — delivering a responsive UI with a clean, scalable component architecture and embedded real-time communication.',
    highlights: [
      'Led the React + TypeScript frontend with maintainable, scalable component architecture',
      'Improved initial page load ~35% (code-splitting, lazy loading, asset optimization)',
      'Cut production bundle size ~25% via tree-shaking & dependency pruning',
      'Integrated WebRTC + WebSockets for in-app video calling and messaging',
    ],
    tags: ['React', 'TypeScript', 'WebRTC', 'REST APIs', 'Django'],
    labels: ['SaaS', 'Real-time'],
    accent: 'violet',
  },
  {
    id: 'rag',
    name: 'RAG Platform & Pipelines',
    subtitle: 'Retrieval-Augmented Generation',
    description:
      'End-to-end Retrieval-Augmented Generation pipelines and platform engineering — adaptable to any company’s domain knowledge, with the DevOps automation to ship it reliably.',
    highlights: [
      'Built RAG pipelines: document ingestion → embedding → vector search → context-aware prompt orchestration',
      'Cut deployment time from ~20 min to under 5 min with GitHub Actions CI/CD (automated tests + rollback)',
      'Reduced post-deploy regression incidents ~30% via automated coverage & pre-merge checks',
      'Containerized services with Docker for consistent dev/staging/prod parity',
    ],
    tags: ['Python', 'Vector DBs', 'LLM APIs', 'GitHub Actions', 'Docker'],
    labels: ['AI', 'Infrastructure'],
    accent: 'teal',
  },
]

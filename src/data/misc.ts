export interface TimelineItem {
  title: string
  org: string
  period: string
  points: string[]
  tag: string
}

export const timeline: TimelineItem[] = [
  {
    title: 'Software Developer',
    org: 'Vibencode Pvt. Ltd.',
    period: 'Mar 2023 – Present',
    tag: 'Full-time',
    points: [
      'Built SalesViking, a real-time AI sales copilot with live in-call coaching',
      'Directed the QByte.ai frontend in React + TypeScript',
      'Engineered RAG pipelines and CI/CD automation across projects',
    ],
  },
  {
    title: 'B.Tech, Information Technology',
    org: 'Indira Gandhi Govt. Engineering College, Sagar',
    period: '2019 – 2023',
    tag: 'Education',
    points: [
      'Bachelor of Technology in Information Technology',
      'Foundation in systems, algorithms & software engineering',
    ],
  },
]

export interface Achievement {
  title: string
  detail: string
  year: string
  icon: 'crown' | 'trophy'
}

export const achievements: Achievement[] = [
  {
    title: 'State Chess Champion',
    detail: 'Won the state chess championship organized by RGPV, Bhopal.',
    year: '2022',
    icon: 'crown',
  },
  {
    title: 'Winner — ChimeraX',
    detail: 'Secured 1st rank in the Sagar Zonal ChimeraX quiz competition.',
    year: '2020',
    icon: 'trophy',
  },
]

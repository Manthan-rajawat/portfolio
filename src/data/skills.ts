export interface SkillGroup {
  title: string
  featured?: boolean
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    featured: true,
    items: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Sass', 'Bootstrap'],
  },
  {
    title: 'Real-Time & AI',
    featured: true,
    items: [
      'WebRTC',
      'WebSockets',
      'Server-Sent Events',
      'Real-time audio streaming',
      'Speech-to-Text',
      'LLM APIs (Claude · GPT · Gemini)',
      'RAG pipelines',
      'Vector databases',
      'Prompt engineering',
    ],
  },
  {
    title: 'Backend',
    items: ['Django', 'Django REST Framework', 'Django Channels', 'Celery', 'Python', 'WebSocket servers', 'REST APIs'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'DevOps & Tooling',
    items: ['Git', 'GitHub', 'GitLab', 'GitHub Actions', 'CI/CD', 'Docker'],
  },
  {
    title: 'AI-Assisted Dev',
    items: ['Claude Code', 'AI code generation', 'AI-driven review'],
  },
]

// Flat list for the hero marquee
export const marqueeSkills = [
  'React',
  'TypeScript',
  'Django',
  'WebRTC',
  'WebSockets',
  'PostgreSQL',
  'Tailwind CSS',
  'RAG',
  'Docker',
  'Python',
  'GraphQL',
  'CI/CD',
  'Three.js',
  'LLM APIs',
]

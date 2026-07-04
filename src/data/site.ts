export const site = {
  name: 'Manthan Singh Kushwah',
  firstName: 'Manthan',
  role: 'Full Stack Web Developer',
  location: 'Gwalior, Madhya Pradesh',
  email: 'manthansingh45@gmail.com',
  phone: '+91 62682 43918',
  // TODO: replace with real profile URLs
  socials: {
    github: 'https://github.com/', // <-- add your GitHub
    linkedin: 'https://linkedin.com/in/', // <-- add your LinkedIn
    email: 'mailto:manthansingh45@gmail.com',
  },
  resumeUrl: '/Resume_Manthan_Singh.pdf',
  roles: [
    'Full Stack Developer',
    'Real-Time & AI Engineer',
    'Frontend Craftsman',
    'React + TypeScript',
  ],
  tagline:
    'I build dynamic, real-time, AI-powered web applications — from scalable backends and live data pipelines to high-performance, expressive frontends.',
  summary:
    'Passionate Full Stack Web Developer with 3+ years of experience building dynamic, real-time, and AI-powered web applications. Skilled across React, TypeScript, Django, and modern databases. I architect end-to-end systems — from scalable backend services and real-time data pipelines to responsive, high-performance frontends — with a strong focus on real-time communication, LLM-powered features, and CI/CD automation.',
}

// EmailJS — fill these from your emailjs.com dashboard (or via .env, see .env.example)
export const emailjs = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
}

# Manthan Singh Kushwah — Portfolio

A dark, cinematic, 3D portfolio showcasing frontend craft. Built with React, TypeScript, React Three Fiber (WebGL/GLSL), GSAP, Framer Motion and Tailwind CSS.

## Features

- **3D hero** — background-removed portrait on a custom GLSL shader plane (chromatic aberration, scanlines, pointer parallax), particle field, bloom postprocessing
- **Smooth scroll** (Lenis) + scroll-progress bar
- **Custom magnetic cursor** and magnetic CTA
- **Animated stat counters** for real production metrics
- **3D tilt project cards**, animated experience timeline, interactive skills grid
- **Working contact form** via EmailJS (mailto fallback until configured)
- Fully responsive · `prefers-reduced-motion` fallbacks · lazy-loaded WebGL

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Configure the contact form

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an email service, an email template (variables: `from_name`, `from_email`, `message`), and grab your Public Key.
3. Copy `.env.example` → `.env` and fill in the three `VITE_EMAILJS_*` values.
4. Restart `npm run dev`. Until configured, the form falls back to opening the visitor's mail client.

## Personalize

- **Social links:** edit `src/data/site.ts` (`socials.github`, `socials.linkedin`).
- **Content:** all copy lives in `src/data/` (`site.ts`, `stats.ts`, `projects.ts`, `skills.ts`, `misc.ts`).
- **Portrait:** replace files in `public/` (`portrait-cutout.png`, `portrait.webp`).

## Deploy

Zero-config on **Vercel** or **Netlify** (Vite preset). Add the `VITE_EMAILJS_*` env vars in the host dashboard.

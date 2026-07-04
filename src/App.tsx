import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import ExperienceTimeline from './components/ExperienceTimeline'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />

      {/* scroll progress bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[200] h-[3px] origin-left bg-gradient-to-r from-amber-glow via-rose-glow to-accent-pink"
        style={{ scaleX: progress }}
      />

      <div className="noise" />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <Nav />
        <Hero />
        <About />
        <ExperienceTimeline />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
        <Footer />
      </motion.main>
    </>
  )
}

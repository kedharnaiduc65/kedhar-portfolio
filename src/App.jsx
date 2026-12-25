import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { SECTIONS } from './data/portfolioData'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    let ticking = false

    const updateNavigationState = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 36)

      // Accurate active-section tracking even for tall multi-viewport sections
      const probeY = window.innerHeight * 0.34
      let current = SECTIONS[0].id

      for (const { id } of SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY) {
          current = id
        }
      }

      // Snap to Contact when scrolled to the very bottom
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        current = SECTIONS[SECTIONS.length - 1].id
      }

      setActiveSection(current)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateNavigationState)
      }
    }

    updateNavigationState()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollToSection = (id) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const currentMeta = SECTIONS.find((s) => s.id === activeSection)
  const isDarkSlide = currentMeta?.theme === 'dark'

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-warm-beige text-charcoal">
      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        isDarkSlide={isDarkSlide}
        onNavigate={scrollToSection}
      />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

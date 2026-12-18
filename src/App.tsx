import { useEffect, useState } from 'react'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import { site } from './site'

const sectionIds = ['index', 'about', 'projects', 'contact'] as const

type SectionId = (typeof sectionIds)[number]

const pageTitles: Record<SectionId, string> = {
  index: `${site.name} — Portfolio`,
  about: `About — ${site.name}`,
  projects: `Projects — ${site.name}`,
  contact: `Contact — ${site.name}`,
}

const theme = {
  dark: { background: '#0b0b0b', text: '#f4f2ed' },
  light: { background: '#f4f2ed', text: '#0b0b0b' },
}

function sectionFromHash(): SectionId {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return (sectionIds as readonly string[]).includes(hash)
    ? (hash as SectionId)
    : 'index'
}

function App() {
  const [active, setActive] = useState<SectionId>(() => sectionFromHash())

  // Jump straight to a deep-linked section on first load.
  useEffect(() => {
    const id = sectionFromHash()
    if (window.location.hash && id !== 'index') {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [])

  // Reveal each page's content the first time it scrolls into view.
  useEffect(() => {
    const panels = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-panel'),
    )

    if (!('IntersectionObserver' in window)) {
      panels.forEach((panel) => panel.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    panels.forEach((panel) => observer.observe(panel))
    return () => observer.disconnect()
  }, [])

  // Track whichever page sits in the middle of the viewport.
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Keep title, browser chrome colour and URL anchor in sync with the active page.
  useEffect(() => {
    const isDark = active === 'index' || active === 'contact'
    const colors = isDark ? theme.dark : theme.light

    document.title = pageTitles[active]
    document.body.style.backgroundColor = colors.background
    document.body.style.color = colors.text
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', colors.background)

    const nextHash = active === 'index' ? '' : `#${active}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}${nextHash}`,
      )
    }
  }, [active])

  return (
    <div className="app">
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

export default App

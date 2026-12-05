import { Suspense, lazy, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import LiveCodingStats from './components/LiveCodingStats'
import Skills from './components/Skills'
import Background from './components/Background'
import Contact from './components/Contact'
import Reveal from './components/Reveal'
import { PROFILE } from './data/portfolio'
import { useCodingStats } from './hooks/useCodingStats'

const CommandPalette = lazy(() => import('./components/CommandPalette'))

export default function App() {
  const { cf, lc, gh, loading, refresh } = useCodingStats()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060911] dark:text-slate-100">
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onToggleTheme={() => setDark((d) => !d)}
          />
        </Suspense>
      )}
      <main>
        <Hero cf={cf} lc={lc} />
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <LiveCodingStats
            cf={cf}
            lc={lc}
            gh={gh}
            loading={loading}
            onRefresh={refresh}
          />
        </Reveal>
        <Reveal>
          <Background />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <footer className="border-t border-slate-200/70 py-6 text-center font-mono text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name} // Built with React
          + Vite + Tailwind CSS
        </p>
      </footer>
    </div>
  )
}

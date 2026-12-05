import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import LiveCodingStats from './components/LiveCodingStats'
import Skills from './components/Skills'
import Background from './components/Background'
import Contact from './components/Contact'
import { PROFILE } from './data/portfolio'

export default function App() {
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b0f17] dark:text-slate-100">
      <Navbar dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <LiveCodingStats />
        <Background />
        <Contact />
      </main>
      <footer className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp;
          Tailwind CSS.
        </p>
      </footer>
    </div>
  )
}

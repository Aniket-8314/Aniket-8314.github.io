import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Code2,
  FileText,
  FolderGit2,
  Mail,
  Search,
  SunMoon,
  Terminal,
  X,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function CommandPalette({ open, onClose, onToggleTheme }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) onClose()
      } else if (e.key === 'Escape' && open) {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const actions = [
    {
      label: 'Jump to Projects',
      hint: '#projects',
      icon: FolderGit2,
      run: () => (window.location.hash = '#projects'),
    },
    {
      label: 'Jump to Live Ratings & Stats',
      hint: '#live-stats',
      icon: Terminal,
      run: () => (window.location.hash = '#live-stats'),
    },
    {
      label: 'Jump to Tech Stack',
      hint: '#skills',
      icon: Code2,
      run: () => (window.location.hash = '#skills'),
    },
    {
      label: 'Jump to Contact',
      hint: '#contact',
      icon: Mail,
      run: () => (window.location.hash = '#contact'),
    },
    {
      label: 'Open Resume (PDF)',
      hint: 'PDF',
      icon: FileText,
      run: () => window.open(PROFILE.resumeUrl, '_blank', 'noreferrer'),
    },
    {
      label: 'Toggle Dark / Light Theme',
      hint: 'Theme',
      icon: SunMoon,
      run: onToggleTheme,
    },
  ].filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-500/30 bg-[#0b111e] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-emerald-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or section..."
            className="w-full bg-transparent font-mono text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-72 overflow-y-auto p-2">
          {actions.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => {
                    item.run()
                    setQuery('')
                    onClose()
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-emerald-500/15 hover:text-emerald-300"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-emerald-400" />
                    <span>{item.label}</span>
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                    {item.hint}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </button>
              </li>
            )
          })}
          {actions.length === 0 && (
            <li className="px-3 py-6 text-center font-mono text-xs text-slate-500">
              No matching commands
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}

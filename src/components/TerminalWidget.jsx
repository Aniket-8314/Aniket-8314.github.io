import { useState } from 'react'
import { Terminal } from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolio'

const QUICK_COMMANDS = ['whoami', 'stack', 'projects', 'stats', 'help']

export default function TerminalWidget({ cf, lc }) {
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([
    {
      cmd: 'whoami',
      output: [
        `${PROFILE.name} — IIT Patna '28 (CPI 8.02)`,
        'Focus: LLM/RAG Agents, FastAPI, Computer Vision, Systems',
      ],
    },
    {
      cmd: 'status --live',
      output: [
        `CF: ${cf?.rating ?? 1253} (max ${cf?.maxRating ?? 1253}) | LC: ${lc?.contestRating ?? 1878} (${lc?.totalSolved ?? 533} solved)`,
        `Projects shipped: ${PROJECTS.length} | Status: [200 OK]`,
      ],
    },
  ])

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    let output = []
    if (cmd === 'help') {
      output = [
        'Available: whoami, stack, projects, stats, contact, clear',
      ]
    } else if (cmd === 'whoami') {
      output = [
        `${PROFILE.name} — ${PROFILE.role}`,
        `B.Tech @ IIT Patna (2024–2028) · ${PROFILE.location}`,
      ]
    } else if (cmd === 'stack') {
      output = [
        'AI/CV : PyTorch, TensorFlow, YOLOv8, OpenCV, LLMs, RAG',
        'Back  : FastAPI, Flask, PostgreSQL, pgvector, Redis, Docker',
        'Front : React, Tailwind CSS, Vite | Langs: C++, Python, SQL',
      ]
    } else if (cmd === 'projects') {
      output = PROJECTS.map(
        (p, i) => `0${i + 1}. ${p.title} [${p.category}]`
      )
    } else if (cmd === 'stats') {
      output = [
        `Codeforces : ${cf?.rating ?? 1253} (peak ${cf?.maxRating ?? 1253}, ${cf?.solvedCount ?? '—'} solved)`,
        `LeetCode   : ${lc?.contestRating ?? 1878} (${lc?.totalSolved ?? 533} solved)`,
      ]
    } else if (cmd === 'contact') {
      output = [
        `Email  : ${PROFILE.email}`,
        `GitHub : github.com/${PROFILE.handles.github}`,
      ]
    } else {
      output = [`command not found: ${cmd}. Try "help".`]
    }

    setHistory((prev) => [...prev.slice(-3), { cmd: rawCmd.trim(), output }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-300/90 bg-[#070b14] text-slate-100 shadow-2xl dark:border-emerald-500/30">
      {/* Window bar */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#0b1220] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <Terminal className="h-3 w-3 text-emerald-400" />
          <span>aniket@iitp:~</span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">zsh</span>
      </div>

      {/* Output */}
      <div className="space-y-2.5 p-4 font-mono text-xs leading-relaxed">
        {history.map((entry, idx) => (
          <div key={idx}>
            <p className="text-emerald-400">
              <span className="text-cyan-400">➜</span> {entry.cmd}
            </p>
            {entry.output.map((line, i) => (
              <p key={i} className="pl-3.5 text-slate-300">
                {line}
              </p>
            ))}
          </div>
        ))}

        {/* Interactive prompt */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="text-cyan-400">➜</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='type "help" or click below...'
            aria-label="Interactive terminal input"
            className="w-full bg-transparent text-xs text-emerald-300 placeholder-slate-600 outline-none"
          />
        </form>
      </div>

      {/* Quick command pills */}
      <div className="flex flex-wrap gap-1.5 border-t border-slate-800/90 bg-[#0a101c] px-4 py-2.5">
        {QUICK_COMMANDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => runCommand(c)}
            className="rounded-md border border-slate-700/80 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-emerald-500/60 hover:text-emerald-300"
          >
            $ {c}
          </button>
        ))}
      </div>
    </div>
  )
}

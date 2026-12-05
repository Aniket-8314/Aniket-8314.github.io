import { useMemo, useState } from 'react'
import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'
import { GithubIcon } from './Icons'

const ACCENT_MAP = {
  'AI / ML': {
    banner: 'from-emerald-500/15 via-teal-500/10 to-cyan-500/15',
    badge: 'text-emerald-600 dark:text-emerald-400',
  },
  'Full-Stack': {
    banner: 'from-cyan-500/15 via-sky-500/10 to-indigo-500/15',
    badge: 'text-cyan-600 dark:text-cyan-400',
  },
  Backend: {
    banner: 'from-violet-500/15 via-purple-500/10 to-indigo-500/15',
    badge: 'text-violet-600 dark:text-violet-400',
  },
  'Computer Vision': {
    banner: 'from-amber-500/15 via-orange-500/10 to-rose-500/15',
    badge: 'text-amber-600 dark:text-amber-400',
  },
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)))
    return ['All', ...unique]
  }, [])

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  // Balance 7 cards cleanly into 3 full rows on desktop when showing "All"
  const shouldFeatureFirst =
    activeCategory === 'All' && filtered.length % 3 === 1

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            01 // Selected Work
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === activeCategory
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {filtered.map((project, index) => {
          const isWide = shouldFeatureFirst && index === 0
          const accent = ACCENT_MAP[project.category] ?? ACCENT_MAP['AI / ML']

          return (
            <article
              key={project.id}
              className={`card-surface group flex flex-col justify-between overflow-hidden hover:-translate-y-1 ${
                isWide ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Visual Preview Header */}
                <div
                  className={`relative flex items-center justify-between border-b border-slate-200/70 bg-gradient-to-r px-6 py-4 dark:border-slate-800/80 ${accent.banner}`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 shadow-xs dark:bg-slate-950/70 ${accent.badge}`}
                    >
                      <FolderGit2 className="h-4.5 w-4.5" />
                    </div>
                    {isWide && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <Sparkles className="h-3 w-3" />
                        Flagship
                      </span>
                    )}
                  </div>

                  <span className="rounded-full border border-slate-200/80 bg-white/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 pb-0">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    {project.highlights.map((point, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      Source Code
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

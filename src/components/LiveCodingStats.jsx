import { useCallback, useEffect, useState } from 'react'
import {
  Activity,
  Code2,
  ExternalLink,
  RefreshCw,
  Terminal,
  TrendingUp,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const FALLBACK_CF = {
  rating: 1253,
  maxRating: 1253,
  rank: 'pupil',
  solvedCount: null,
  contests: [],
  live: false,
}

const FALLBACK_LC = {
  totalSolved: 533,
  easySolved: 206,
  mediumSolved: 297,
  hardSolved: 30,
  contestRating: 1878,
  contestAttend: 22,
  recentAccepted: [],
  live: false,
}

export default function LiveCodingStats() {
  const [cf, setCf] = useState(FALLBACK_CF)
  const [lc, setLc] = useState(FALLBACK_LC)
  const [loading, setLoading] = useState(true)

  const fetchStats = useCallback(async () => {
    setLoading(true)
    const cfHandle = PROFILE.handles.codeforces
    const lcHandle = PROFILE.handles.leetcode

    // 1. Codeforces official public API (CORS-enabled)
    const cfPromise = (async () => {
      try {
        const [infoRes, ratingRes, statusRes] = await Promise.all([
          fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`),
          fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}`),
          fetch(
            `https://codeforces.com/api/user.status?handle=${cfHandle}&from=1&count=1000`
          ),
        ])

        const infoJson = await infoRes.json()
        const ratingJson = await ratingRes.json()
        const statusJson = await statusRes.json()

        const user = infoJson.status === 'OK' ? infoJson.result[0] : null
        const contests =
          ratingJson.status === 'OK' ? ratingJson.result.slice(-10) : []

        let solvedCount = null
        if (statusJson.status === 'OK') {
          const solved = new Set()
          for (const sub of statusJson.result) {
            if (sub.verdict === 'OK' && sub.problem) {
              solved.add(`${sub.problem.contestId ?? 'x'}-${sub.problem.index}`)
            }
          }
          solvedCount = solved.size
        }

        if (user) {
          setCf({
            rating: user.rating ?? FALLBACK_CF.rating,
            maxRating: user.maxRating ?? FALLBACK_CF.maxRating,
            rank: user.rank ?? FALLBACK_CF.rank,
            solvedCount,
            contests,
            live: true,
          })
        }
      } catch {
        // Keep fallback values
      }
    })()

    // 2. LeetCode public proxy APIs with graceful fallback
    const lcPromise = (async () => {
      try {
        const [statsRes, contestRes] = await Promise.allSettled([
          fetch(`https://leetcode-api-faisalshohag.vercel.app/${lcHandle}`),
          fetch(`https://alfa-leetcode-api.onrender.com/${lcHandle}/contest`),
        ])

        let next = { ...FALLBACK_LC }
        let anyLive = false

        if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
          const data = await statsRes.value.json()
          if (typeof data.totalSolved === 'number') {
            anyLive = true
            const seen = new Set()
            const recentAccepted = []
            for (const sub of data.recentSubmissions || []) {
              if (
                sub.statusDisplay === 'Accepted' &&
                sub.titleSlug &&
                !seen.has(sub.titleSlug)
              ) {
                seen.add(sub.titleSlug)
                recentAccepted.push({
                  title: sub.title,
                  slug: sub.titleSlug,
                  lang: sub.lang,
                })
                if (recentAccepted.length >= 4) break
              }
            }
            next = {
              ...next,
              totalSolved: data.totalSolved,
              easySolved: data.easySolved ?? next.easySolved,
              mediumSolved: data.mediumSolved ?? next.mediumSolved,
              hardSolved: data.hardSolved ?? next.hardSolved,
              recentAccepted,
            }
          }
        }

        if (contestRes.status === 'fulfilled' && contestRes.value.ok) {
          const cData = await contestRes.value.json()
          if (typeof cData.contestRating === 'number') {
            anyLive = true
            next.contestRating = Math.round(cData.contestRating)
            next.contestAttend = cData.contestAttend ?? next.contestAttend
          }
        }

        setLc({ ...next, live: anyLive })
      } catch {
        // Keep fallback values
      }
    })()

    await Promise.allSettled([cfPromise, lcPromise])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const recentCf = [...cf.contests].reverse().slice(0, 4)

  return (
    <section
      id="live-stats"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Competitive Programming
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Live Ratings &amp; Questions
          </h2>
        </div>

        <button
          type="button"
          onClick={fetchStats}
          disabled={loading}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
          />
          {loading ? 'Refreshing...' : 'Refresh Live Stats'}
        </button>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Codeforces Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Codeforces
                  </h3>
                  <StatusBadge live={cf.live} />
                </div>
                <a
                  href={PROFILE.links.codeforces}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-emerald-500 dark:text-slate-400"
                >
                  @{PROFILE.handles.codeforces}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="text-right">
              <p className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {cf.rating}
              </p>
              <p className="font-mono text-[11px] capitalize text-emerald-600 dark:text-emerald-400">
                {cf.rank} · max {cf.maxRating}
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Problems Solved
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                {cf.solvedCount !== null ? cf.solvedCount : '—'}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Rating Trend
              </p>
              <div className="mt-1">
                <RatingSparkline contests={cf.contests} />
              </div>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
              Recent Rating Changes
            </p>
            {recentCf.length > 0 ? (
              <ul className="space-y-2">
                {recentCf.map((c) => {
                  const delta = c.newRating - c.oldRating
                  const positive = delta >= 0
                  return (
                    <li
                      key={c.contestId}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800 dark:text-slate-200">
                          {c.contestName}
                        </p>
                        <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          Rank #{c.rank} · {c.oldRating} → {c.newRating}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                          positive
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {positive ? `+${delta}` : delta}
                      </span>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Loading recent Codeforces contests...
              </p>
            )}
          </div>
        </div>

        {/* LeetCode Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    LeetCode
                  </h3>
                  <StatusBadge live={lc.live} />
                </div>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-emerald-500 dark:text-slate-400"
                >
                  @{PROFILE.handles.leetcode}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="text-right">
              <p className="font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                {lc.contestRating}
              </p>
              <p className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                {lc.contestAttend} contests
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Total Solved
              </span>
              <span className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                {lc.totalSolved}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-xs">
              <div className="rounded-lg bg-emerald-500/10 px-2 py-1.5 text-emerald-700 dark:text-emerald-400">
                <span className="block font-bold">{lc.easySolved}</span>
                <span className="text-[10px] uppercase">Easy</span>
              </div>
              <div className="rounded-lg bg-amber-500/10 px-2 py-1.5 text-amber-700 dark:text-amber-400">
                <span className="block font-bold">{lc.mediumSolved}</span>
                <span className="text-[10px] uppercase">Medium</span>
              </div>
              <div className="rounded-lg bg-rose-500/10 px-2 py-1.5 text-rose-700 dark:text-rose-400">
                <span className="block font-bold">{lc.hardSolved}</span>
                <span className="text-[10px] uppercase">Hard</span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Activity className="h-3.5 w-3.5 text-amber-500" />
              Recent Accepted Questions
            </p>
            {lc.recentAccepted.length > 0 ? (
              <ul className="space-y-2">
                {lc.recentAccepted.map((q) => (
                  <li key={q.slug}>
                    <a
                      href={`https://leetcode.com/problems/${q.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs transition hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                      <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                        {q.title}
                      </span>
                      <span className="shrink-0 rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {q.lang || 'AC'}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                View full submission history on{' '}
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-emerald-600 underline dark:text-emerald-400"
                >
                  LeetCode
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatusBadge({ live }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
        live
          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
          : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          live ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
        }`}
      />
      {live ? 'Live' : 'Cached'}
    </span>
  )
}

function RatingSparkline({ contests }) {
  if (!contests || contests.length < 2) {
    return (
      <span className="font-mono text-xs text-slate-400">10-contest graph</span>
    )
  }

  const ratings = contests.map((c) => c.newRating)
  const min = Math.min(...ratings) - 20
  const max = Math.max(...ratings) + 20
  const width = 140
  const height = 28

  const points = ratings
    .map((r, i) => {
      const x = (i / (ratings.length - 1)) * width
      const y = height - ((r - min) / (max - min || 1)) * height
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-7 w-full overflow-visible"
      aria-label="Codeforces rating sparkline"
    >
      <polyline
        fill="none"
        stroke="#10b981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

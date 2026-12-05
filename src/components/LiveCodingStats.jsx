import { Code2, ExternalLink, RefreshCw, Terminal } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon } from './Icons'

export default function LiveCodingStats({ cf, lc, gh, loading, onRefresh }) {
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
            Live Ratings &amp; Problem Counts
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>{gh.publicRepos} Public Repos</span>
          </a>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-emerald-500/50 hover:text-emerald-600 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
            />
            {loading ? 'Refreshing...' : 'Refresh Live Stats'}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Codeforces Card */}
        <div className="card-surface flex flex-col justify-between p-6">
          <div>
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
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Questions Solved
                </p>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {cf.solvedCount !== null ? cf.solvedCount : '—'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Contests &amp; Last Δ
                </p>
                <p className="mt-0.5 flex items-center gap-2 font-mono text-xl font-bold text-slate-900 dark:text-white">
                  <span>{cf.contestsCount || '—'}</span>
                  {cf.lastDelta !== null && (
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-xs font-semibold ${
                        cf.lastDelta >= 0
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {cf.lastDelta >= 0 ? `+${cf.lastDelta}` : cf.lastDelta}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Rating Trend (Last 10 Contests)
                </p>
                <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  Peak {cf.maxRating}
                </span>
              </div>
              <RatingSparkline contests={cf.contests} stroke="#06b6d4" />
            </div>
          </div>

          <a
            href={PROFILE.links.codeforces}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:text-cyan-400"
          >
            View Codeforces Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* LeetCode Card */}
        <div className="card-surface flex flex-col justify-between p-6">
          <div>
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
                  {lc.contestTopPct
                    ? ` · Top ${lc.contestTopPct.toFixed(1)}%`
                    : ''}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Questions Solved
                </p>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {lc.totalSolved}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Global Ranking
                </p>
                <p className="mt-0.5 font-mono text-xl font-bold text-slate-900 dark:text-white">
                  {lc.ranking ? `#${lc.ranking.toLocaleString()}` : 'Top 5%'}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Difficulty Breakdown
                </p>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {lc.easySolved}E · {lc.mediumSolved}M · {lc.hardSolved}H
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-2 text-emerald-700 dark:text-emerald-400">
                  <span className="block text-base font-bold">
                    {lc.easySolved}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide">
                    Easy
                  </span>
                </div>
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-2 py-2 text-amber-700 dark:text-amber-400">
                  <span className="block text-base font-bold">
                    {lc.mediumSolved}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide">
                    Medium
                  </span>
                </div>
                <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-2 py-2 text-rose-700 dark:text-rose-400">
                  <span className="block text-base font-bold">
                    {lc.hardSolved}
                  </span>
                  <span className="text-[10px] uppercase tracking-wide">
                    Hard
                  </span>
                </div>
              </div>

              {lc.contests.length >= 2 && (
                <div className="mt-4 border-t border-slate-200/70 pt-3 dark:border-slate-800">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Contest Rating Trend
                  </p>
                  <RatingSparkline contests={lc.contests} stroke="#f59e0b" />
                </div>
              )}
            </div>
          </div>

          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-amber-500/50 hover:text-amber-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:text-amber-400"
          >
            View LeetCode Profile
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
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

function RatingSparkline({ contests, stroke = '#06b6d4' }) {
  if (!contests || contests.length < 2) {
    return (
      <div className="flex h-12 items-center font-mono text-xs text-slate-400">
        Loading rating trend...
      </div>
    )
  }

  const ratings = contests.map((c) => c.rating)
  const min = Math.min(...ratings) - 20
  const max = Math.max(...ratings) + 20
  const width = 260
  const height = 44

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
      className="h-11 w-full overflow-visible"
      aria-label="Rating trend sparkline"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

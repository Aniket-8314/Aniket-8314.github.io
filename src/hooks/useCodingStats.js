import { useCallback, useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolio'

const CACHE_KEY = 'aniket_coding_stats_v1'
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

export const FALLBACK_CF = {
  rating: 1253,
  maxRating: 1253,
  rank: 'pupil',
  solvedCount: null,
  contestsCount: 0,
  lastDelta: null,
  contests: [],
  live: false,
}

export const FALLBACK_LC = {
  totalSolved: 533,
  easySolved: 206,
  mediumSolved: 297,
  hardSolved: 30,
  ranking: null,
  contestRating: 1878,
  contestAttend: 22,
  contestTopPct: null,
  contests: [],
  live: false,
}

export const FALLBACK_GH = {
  publicRepos: 22,
  followers: null,
  live: false,
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function writeCache(cf, lc, gh) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), cf, lc, gh })
    )
  } catch {
    // Ignore storage quota errors
  }
}

export function useCodingStats() {
  const cached = readCache()
  const [cf, setCf] = useState(() => cached?.cf ?? FALLBACK_CF)
  const [lc, setLc] = useState(() => cached?.lc ?? FALLBACK_LC)
  const [gh, setGh] = useState(() => cached?.gh ?? FALLBACK_GH)
  const [loading, setLoading] = useState(() => !cached)

  const fetchAll = useCallback(async (force = false) => {
    if (!force) {
      const hit = readCache()
      if (hit) {
        setCf(hit.cf)
        setLc(hit.lc)
        setGh(hit.gh)
        setLoading(false)
        return
      }
    }

    setLoading(true)
    const cfHandle = PROFILE.handles.codeforces
    const lcHandle = PROFILE.handles.leetcode
    const ghHandle = PROFILE.handles.github

    let nextCf = FALLBACK_CF
    let nextLc = FALLBACK_LC
    let nextGh = FALLBACK_GH

    const cfPromise = (async () => {
      try {
        const [infoRes, ratingRes, statusRes] = await Promise.all([
          fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}`),
          fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}`),
          fetch(
            `https://codeforces.com/api/user.status?handle=${cfHandle}&from=1&count=5000`
          ),
        ])

        const infoJson = await infoRes.json()
        const ratingJson = await ratingRes.json()
        const statusJson = await statusRes.json()

        const user = infoJson.status === 'OK' ? infoJson.result[0] : null
        const allContests =
          ratingJson.status === 'OK' ? ratingJson.result : []
        const contests = allContests.slice(-10).map((c) => ({
          rating: c.newRating,
        }))
        const latest = allContests[allContests.length - 1]
        const lastDelta = latest ? latest.newRating - latest.oldRating : null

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
          nextCf = {
            rating: user.rating ?? FALLBACK_CF.rating,
            maxRating: user.maxRating ?? FALLBACK_CF.maxRating,
            rank: user.rank ?? FALLBACK_CF.rank,
            solvedCount,
            contestsCount: allContests.length,
            lastDelta,
            contests,
            live: true,
          }
          setCf(nextCf)
        }
      } catch {
        // Keep fallback values
      }
    })()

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
            next = {
              ...next,
              totalSolved: data.totalSolved,
              easySolved: data.easySolved ?? next.easySolved,
              mediumSolved: data.mediumSolved ?? next.mediumSolved,
              hardSolved: data.hardSolved ?? next.hardSolved,
              ranking: data.ranking ?? next.ranking,
            }
          }
        }

        if (contestRes.status === 'fulfilled' && contestRes.value.ok) {
          const cData = await contestRes.value.json()
          if (typeof cData.contestRating === 'number') {
            anyLive = true
            const attended = Array.isArray(cData.contestParticipation)
              ? cData.contestParticipation
                  .filter((p) => p.attended && typeof p.rating === 'number')
                  .slice(-10)
                  .map((p) => ({ rating: Math.round(p.rating) }))
              : []
            next.contestRating = Math.round(cData.contestRating)
            next.contestAttend = cData.contestAttend ?? next.contestAttend
            next.contestTopPct =
              typeof cData.contestTopPercentage === 'number'
                ? cData.contestTopPercentage
                : null
            next.contests = attended
          }
        }

        nextLc = { ...next, live: anyLive }
        setLc(nextLc)
      } catch {
        // Keep fallback values
      }
    })()

    const ghPromise = (async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${ghHandle}`)
        if (!res.ok) return
        const data = await res.json()
        if (typeof data.public_repos === 'number') {
          nextGh = {
            publicRepos: data.public_repos,
            followers: data.followers ?? null,
            live: true,
          }
          setGh(nextGh)
        }
      } catch {
        // Keep fallback values
      }
    })()

    await Promise.allSettled([cfPromise, lcPromise, ghPromise])
    writeCache(nextCf, nextLc, nextGh)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchAll(false)
  }, [fetchAll])

  const refresh = useCallback(() => fetchAll(true), [fetchAll])

  return { cf, lc, gh, loading, refresh }
}

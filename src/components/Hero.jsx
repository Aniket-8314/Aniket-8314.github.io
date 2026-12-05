import { useState } from 'react'
import { ArrowRight, Code2, FileText, Mail, Terminal } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { PROFILE } from '../data/portfolio'

export default function Hero({ cf, lc }) {
  const [imgError, setImgError] = useState(false)

  const totalDsa =
    lc && cf
      ? `${lc.totalSolved + (cf.solvedCount ?? 0)}${cf.solvedCount ? '' : '+'}`
      : '500+'

  const heroStats = [
    { label: 'DSA Problems', value: totalDsa },
    { label: 'LeetCode Peak', value: lc ? `${lc.contestRating}` : '1800+' },
    { label: 'Codeforces Peak', value: cf ? `${cf.maxRating}` : '1200+' },
    { label: 'IIT Patna CPI', value: '8.02' },
  ]

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 bg-dot-grid dark:border-slate-800/70"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7 lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {PROFILE.badge}
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-slate-600 sm:text-base dark:text-slate-300">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <FileText className="h-4 w-4 text-emerald-500" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <SocialPill href={PROFILE.links.github} label="GitHub">
              <GithubIcon className="h-4 w-4" />
            </SocialPill>
            <SocialPill href={PROFILE.links.linkedin} label="LinkedIn">
              <LinkedinIcon className="h-4 w-4" />
            </SocialPill>
            <SocialPill href={PROFILE.links.leetcode} label="LeetCode">
              <Code2 className="h-4 w-4" />
            </SocialPill>
            <SocialPill href={PROFILE.links.codeforces} label="Codeforces">
              <Terminal className="h-4 w-4" />
            </SocialPill>
            <SocialPill href={`mailto:${PROFILE.email}`} label="Email">
              <Mail className="h-4 w-4" />
            </SocialPill>
          </div>
        </div>

        {/* Profile & Stats Card */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center gap-4">
              {!imgError ? (
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  onError={() => setImgError(true)}
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-emerald-500/30"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 font-mono text-xl font-bold text-emerald-500 ring-2 ring-emerald-500/30">
                  AK
                </div>
              )}
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {PROFILE.location}
                </p>
                <p className="mt-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  B.Tech · IIT Patna
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SocialPill({ href, label, children }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-emerald-400"
    >
      {children}
      <span>{label}</span>
    </a>
  )
}

import { Award, BadgeCheck, GraduationCap } from 'lucide-react'
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolio'

export default function Background() {
  return (
    <section id="background" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          04 // Credentials
        </p>
        <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Education &amp; Achievements
        </h2>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Education + Certification */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  {EDUCATION.period}
                </p>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {EDUCATION.institution}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm font-medium text-slate-700 dark:text-slate-200">
              {EDUCATION.degree}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                CPI: {EDUCATION.cpi}
              </span>
              <span>{EDUCATION.location}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <BadgeCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                Certifications
              </h3>
            </div>

            <ul className="mt-4 space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="text-sm text-slate-700 dark:text-slate-300">
                  <p className="font-medium text-slate-900 dark:text-white">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Instructor: {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Achievements */}
        <div className="lg:col-span-7">
          <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                Highlights &amp; Competitive Programming
              </h3>
            </div>

            <div className="mt-6 space-y-4">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {item.detail}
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

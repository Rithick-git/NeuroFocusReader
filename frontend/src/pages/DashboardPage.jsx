import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { formatPoints, calmQuote } from '../utils/helpers.js'
import { Sparkles, Compass, FileText, BrainCircuit, Smile } from 'lucide-react'

const statCards = [
  { title: 'Reading streak', value: '5 days', icon: Compass, accent: 'from-cyan-400 to-blue-400' },
  { title: 'Motivation', value: calmQuote(), icon: Smile, accent: 'from-violet-400 to-fuchsia-400' },
  { title: 'Progress score', value: 'Mindful', icon: BrainCircuit, accent: 'from-emerald-400 to-teal-400' },
]

const DashboardPage = () => {
  const { user } = useAuth()
  const progress = user?.progress ?? {}

  const overview = useMemo(
    () => [
      { label: 'Level', value: progress.level || 1 },
      { label: 'XP', value: progress.xp || 0 },
      { label: 'Points', value: formatPoints(progress.points || 0) },
      { label: 'Focus streak', value: `${progress.streak || 0} days` },
    ],
    [progress],
  )

  return (
    <div className="space-y-8 pb-4">
      <section className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-semibold text-cyan-600 dark:text-cyan-200">Calm reading & ADHD-friendly focus</span>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Your progress feels peaceful today.</h2>
            <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
              Discover Dyslexia-friendly tools, reading practice, and gentle motivation designed to reduce overwhelm.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-3xl bg-slate-50 p-5 shadow-soft dark:bg-slate-950/80">
            <div className="rounded-3xl bg-slate-200 p-4 text-cyan-600 dark:bg-slate-800 dark:text-cyan-300">
              <Sparkles size={28} />
            </div>
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back,</p>
              <p className="text-xl font-semibold text-slate-900 dark:text-white">{user?.username || 'Reader'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-5">
          <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Skill focus</p>
                <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Daily motivation</h3>
              </div>
              <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Gentle pace</div>
            </div>
            <p className="mt-5 text-slate-600 dark:text-slate-300">{calmQuote()}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {overview.map((item) => (
              <div key={item.label} className="rounded-[28px] border border-slate-200 bg-white/85 p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/85">
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
            <FileText size={22} className="text-cyan-600 dark:text-cyan-300" />
            <h3 className="text-xl font-semibold">Try the Dyslexia Text Converter</h3>
          </div>
          <p className="mt-4 text-slate-500 dark:text-slate-400">
            Convert regular text into a dyslexia-friendly preview with adjustable spacing, font size, and reading settings.
          </p>
          <div className="mt-6 grid gap-3">
            <div className="rounded-3xl bg-slate-50 p-4 text-slate-600 dark:bg-slate-950/80 dark:text-slate-300">• Use calm pastel colors and ample spacing.</div>
            <div className="rounded-3xl bg-slate-50 p-4 text-slate-600 dark:bg-slate-950/80 dark:text-slate-300">• Improve reading focus with OpenDyslexic-style UI.</div>
            <div className="rounded-3xl bg-slate-50 p-4 text-slate-600 dark:bg-slate-950/80 dark:text-slate-300">• Save notes and track progress.</div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
              <div className={`inline-flex items-center justify-center rounded-3xl bg-gradient-to-br ${card.accent} p-4 text-white shadow-soft`}>
                <Icon size={24} />
              </div>
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">{card.title}</p>
              <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{card.value}</p>
            </div>
          )
        })}
      </section>
    </div>
  )
}

export default DashboardPage

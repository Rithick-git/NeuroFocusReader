import { useEffect, useState } from 'react'
import api from '../utils/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { Moon, Sun, Settings, Type, Sparkles, SlidersHorizontal } from 'lucide-react'

const SettingsPage = () => {
  const { user, fetchProfile } = useAuth()
  const [settings, setSettings] = useState(user?.settings || {})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    setSettings(user?.settings || {})
  }, [user])

  const handleSave = async () => {
    setLoading(true)
    try {
      const response = await api.put('/settings', settings)
      setSettings(response.data)
      setStatus('Settings updated successfully.')
      fetchProfile()
    } catch (error) {
      setStatus('Unable to update settings. Please try again.')
    } finally {
      setLoading(false)
      setTimeout(() => setStatus(''), 3000)
    }
  }

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-8 pb-6">
      <section className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300/80">Personal settings</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Customize how you read and learn</h2>
            <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">Choose theme, font, focus mode, and reduced motion for a calmer experience.</p>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Responsive & accessible</div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/95 dark:text-slate-300">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Sun size={18} /> Theme
              </div>
              <select
                value={settings.theme || 'light'}
                onChange={(e) => handleChange('theme', e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>

            <label className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/95 dark:text-slate-300">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Type size={18} /> Font style
              </div>
              <select
                value={settings.fontStyle || 'OpenDyslexic'}
                onChange={(e) => handleChange('fontStyle', e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="OpenDyslexic">OpenDyslexic</option>
                <option value="Arial">Arial</option>
                <option value="Verdana">Verdana</option>
              </select>
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/95 dark:text-slate-300">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Moon size={18} /> Focus mode
              </div>
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('focusMode', !settings.focusMode)}
                  className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                    settings.focusMode ? 'bg-cyan-500 text-slate-950' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {settings.focusMode ? 'On' : 'Off'}
                </button>
              </div>
            </label>

            <label className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/95 dark:text-slate-300">
              <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <Sparkles size={18} /> Reduced motion
              </div>
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('reducedMotion', !settings.reducedMotion)}
                  className={`rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                    settings.reducedMotion ? 'bg-cyan-500 text-slate-950' : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {settings.reducedMotion ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </label>
          </div>

          <label className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/95 dark:text-slate-300">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <SlidersHorizontal size={18} /> Animation intensity
            </div>
            <select
              value={settings.animationIntensity || 'medium'}
              onChange={(e) => handleChange('animationIntensity', e.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>

          <button
            onClick={handleSave}
            disabled={loading}
            className="mt-2 inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Save settings
          </button>

          {status && <p className="mt-3 text-sm text-cyan-300">{status}</p>}
        </div>

        <aside className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
            <Settings size={22} className="text-cyan-600 dark:text-cyan-300" />
            <p className="font-semibold">Personal preferences</p>
          </div>
          <p className="mt-4 text-slate-500 dark:text-slate-400">Your preferences are stored safely and used to make the app feel calmer and more supportive.</p>
        </aside>
      </section>
    </div>
  )
}

export default SettingsPage

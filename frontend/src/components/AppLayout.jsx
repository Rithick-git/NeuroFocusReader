import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { LayoutDashboard, Sparkles, Feather, BookOpen, Settings, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const menu = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/converter', label: 'Text Converter', icon: Feather },
  { to: '/practice', label: 'Practice', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const formatTitle = (pathname) => {
  if (pathname === '/') return 'Dashboard'
  return pathname
    .replace('/', '')
    .replace('-', ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const AppLayout = () => {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-6 px-4 py-5 lg:px-8">
        <div className="mb-4 flex flex-col gap-3 rounded-[32px] border border-slate-200 bg-white/90 p-4 text-slate-600 shadow-soft dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300 lg:hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/80">Menu</p>
              <p className="mt-1 text-lg font-semibold text-white">NeuroFocus Reader</p>
            </div>
            <button onClick={logout} className="rounded-3xl bg-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
              Logout
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {menu.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-3xl px-4 py-3 text-sm transition ${
                      isActive ? 'bg-slate-200 text-slate-900 shadow-soft dark:bg-slate-700 dark:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </div>

        <div className="flex flex-1 gap-6">
          <aside className="hidden w-72 shrink-0 rounded-[32px] bg-white p-6 shadow-soft dark:bg-slate-900/90 lg:flex lg:flex-col">
            <div className="mb-8 flex items-center gap-3 rounded-3xl bg-slate-100 p-4 dark:bg-slate-800/80">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 text-slate-900 dark:text-slate-100">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">NeuroFocus Reader</p>
                <p className="font-semibold text-slate-900 dark:text-white">Hello, {user?.username || 'Reader'}</p>
              </div>
            </div>

            <nav className="flex flex-1 flex-col gap-2">
              {menu.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-3xl px-4 py-3 text-sm transition-all duration-200 ${
                        isActive ? 'bg-slate-200 text-slate-900 shadow-soft dark:bg-slate-700 dark:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </NavLink>
                )
              })}
            </nav>

            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/90">
              <p className="text-sm text-slate-500 dark:text-slate-400">Need a calm focus boost?</p>
              <p className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">Keep reading with gentle pacing.</p>
            </div>

            <button
              onClick={logout}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <ShieldCheck size={16} />
              Log out
            </button>
          </aside>

          <main className="flex-1 rounded-[32px] bg-white/95 px-4 pb-10 pt-4 shadow-soft dark:bg-slate-950/95 sm:px-6 md:px-8">
            <div className="mb-4 flex items-center justify-between gap-4 rounded-3xl bg-slate-50 p-4 text-slate-600 shadow-soft dark:bg-slate-900/80 dark:text-slate-300 md:items-start">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-400 dark:text-cyan-300/80">Current page</p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{formatTitle(pathname)}</h1>
              </div>
              <div className="rounded-3xl bg-slate-200 px-4 py-3 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
              </div>
            </div>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppLayout

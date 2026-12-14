import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-slate-100">
      <div className="w-full max-w-2xl rounded-[32px] border border-slate-800 bg-slate-900/95 p-10 text-center shadow-soft">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Page not found</p>
        <h1 className="mt-4 text-5xl font-semibold text-white">404</h1>
        <p className="mt-4 text-lg text-slate-400">Looks like your calm reading path wandered off course.</p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
        >
          Return home
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage

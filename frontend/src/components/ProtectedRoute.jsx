import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const ProtectedRoute = () => {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/95 px-8 py-6 shadow-soft">
          <p className="text-lg font-semibold">Loading your dashboard...</p>
        </div>
      </div>
    )
  }
  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../utils/api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState(null)

  const fetchProfile = async () => {
    try {
      const response = await api.get('/auth/me')
      setUser(response.data)
      setAuthError(null)
      applyTheme(response.data.settings?.theme || 'light')
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  useEffect(() => {
    if (user?.settings?.theme) {
      applyTheme(user.settings.theme)
    }
  }, [user?.settings?.theme])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      fetchProfile()
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    const { token, user: userData } = response.data
    localStorage.setItem('token', token)
    setUser(userData)
    return userData
  }

  const signup = async (data) => {
    const response = await api.post('/auth/signup', data)
    const { token, user: userData } = response.data
    localStorage.setItem('token', token)
    setUser(userData)
    return userData
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, loading, authError, login, signup, logout, fetchProfile }),
    [user, loading, authError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

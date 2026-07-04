import { createContext, useContext, useState, useEffect } from 'react'
import { loginUser, registerUser } from '../api/axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })
  const [loading, setLoading] = useState(false)

  const login = async (credentials) => {
    setLoading(true)
    try {
      const { data } = await loginUser(credentials)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
      setUser(data)
      toast.success(`Welcome back, ${data.name}!`)
      return { success: true, isAdmin: data.role === 'admin' }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed')
      return { success: false }
    } finally { setLoading(false) }
  }

  const register = async (credentials) => {
    setLoading(true)
    try {
      const { data } = await registerUser(credentials)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data))
      setUser(data)
      toast.success('Account created successfully!')
      return { success: true }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
      return { success: false }
    } finally { setLoading(false) }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    toast.success('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

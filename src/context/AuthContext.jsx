import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login') // 'login' | 'register'

  const login = (email, password) => {
    // Simulate login
    const userData = {
      id: Date.now(),
      name: email.split('@')[0].replace('.', ' '),
      email,
      avatar: email[0].toUpperCase(),
      joinDate: new Date().toLocaleDateString('ar-EG'),
      orders: [
        { id: '#ORD-001', product: 'Sauvage Elixir', brand: 'Dior', price: '$245', status: 'delivered', date: '١٠ أبريل ٢٠٢٦' },
        { id: '#ORD-002', product: 'Aventus', brand: 'Creed', price: '$299', status: 'shipped', date: '١١ أبريل ٢٠٢٦' },
      ],
      points: 1240,
    }
    setUser(userData)
    setAuthOpen(false)
  }

  const register = (name, email, password) => {
    const userData = {
      id: Date.now(),
      name,
      email,
      avatar: name[0].toUpperCase(),
      joinDate: new Date().toLocaleDateString('ar-EG'),
      orders: [],
      points: 100,
    }
    setUser(userData)
    setAuthOpen(false)
  }

  const logout = () => setUser(null)

  const openLogin = () => { setAuthMode('login'); setAuthOpen(true) }
  const openRegister = () => { setAuthMode('register'); setAuthOpen(true) }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, authOpen, setAuthOpen, authMode, setAuthMode, openLogin, openRegister }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

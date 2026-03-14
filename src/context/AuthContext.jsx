import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth, googleProvider } from '../config/firebase'

const AuthContext = createContext(null)

const parseAdminEmails = () => {
  const envValue = import.meta.env.VITE_ADMIN_EMAILS || ''
  return envValue
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const isGoogleAuthInProgress = useRef(false)
  const adminEmails = useMemo(parseAdminEmails, [])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null)
        setLoading(false)
        return
      }

      const normalizedEmail = (firebaseUser.email || '').toLowerCase()
      const role = adminEmails.includes(normalizedEmail) ? 'admin' : 'user'

      setUser({ ...firebaseUser, role })
      setLoading(false)
    })

    return unsubscribe
  }, [adminEmails])

  const loginWithGoogle = async () => {
    if (isGoogleAuthInProgress.current) {
      return auth.currentUser
    }

    isGoogleAuthInProgress.current = true
    try {
      const result = await signInWithPopup(auth, googleProvider)
      return result.user
    } finally {
      isGoogleAuthInProgress.current = false
    }
  }

  const logout = () => signOut(auth)

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    loginWithGoogle,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}

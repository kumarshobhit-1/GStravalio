import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore'
import { auth, googleProvider } from '../config/firebase'
import { db } from '../config/firebase'
import { sendWelcomeEmailNotification } from '../services/emailNotificationService'
import { companyCollectionPath, getDefaultCompanyId } from '../lib/saas/dbPaths'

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
  const welcomeEmailInFlightByUid = useRef(new Set())
  const welcomeEmailHandledByUid = useRef(new Set())
  const adminEmails = useMemo(parseAdminEmails, [])

  const sendWelcomeEmailForFirstLogin = async (firebaseUser) => {
    const userEmail = (firebaseUser?.email || '').trim()
    if (!firebaseUser?.uid || !userEmail) {
      return
    }

    const uid = firebaseUser.uid
    const localProcessedKey = `welcome-email-processed:${uid}`

    const isLocallyProcessed = () => {
      try {
        return localStorage.getItem(localProcessedKey) === '1'
      } catch {
        return false
      }
    }

    const markLocallyProcessed = () => {
      try {
        localStorage.setItem(localProcessedKey, '1')
      } catch {
        // Ignore localStorage failures.
      }
    }

    if (welcomeEmailHandledByUid.current.has(uid) || isLocallyProcessed()) {
      return
    }

    if (welcomeEmailInFlightByUid.current.has(uid)) {
      return
    }

    welcomeEmailInFlightByUid.current.add(uid)

    try {
      const companyId = getDefaultCompanyId()
      const scopedProfileRef = doc(db, companyCollectionPath(companyId, 'userProfiles'), firebaseUser.uid)
      const legacyProfileRef = doc(db, 'userProfiles', firebaseUser.uid)
      const scopedWelcomeLogRef = doc(db, companyCollectionPath(companyId, 'leads'), `welcome-email-${firebaseUser.uid}`)

      const buildCommonProfilePayload = () => ({
        email: userEmail,
        name: firebaseUser.displayName || '',
        companyId,
        createdAt: profileData?.createdAt || serverTimestamp(),
        lastLoginAt: serverTimestamp(),
      })

      const writeWelcomeLogFallback = async (payload) => {
        try {
          await setDoc(
            scopedWelcomeLogRef,
            {
              ...payload,
              source: 'welcome-email-report',
              type: 'welcome-email-report',
            },
            { merge: true },
          )
        } catch {
          // Ignore fallback write failures.
        }
      }

      const readProfile = async () => {
        try {
          const scopedSnapshot = await getDoc(scopedProfileRef)
          if (scopedSnapshot.exists()) {
            return { snapshot: scopedSnapshot, ref: scopedProfileRef }
          }
        } catch {
          // Try legacy fallback below.
        }

        try {
          const legacySnapshot = await getDoc(legacyProfileRef)
          if (legacySnapshot.exists()) {
            return { snapshot: legacySnapshot, ref: legacyProfileRef }
          }
        } catch {
          // Ignore read failure.
        }

        try {
          const logSnapshot = await getDoc(scopedWelcomeLogRef)
          if (logSnapshot.exists()) {
            return { snapshot: logSnapshot, ref: scopedWelcomeLogRef }
          }
        } catch {
          // Ignore read failure.
        }

        return { snapshot: null, ref: scopedProfileRef }
      }

      const writeProfile = async (payload) => {
        try {
          await setDoc(scopedProfileRef, payload, { merge: true })
          return
        } catch {
          // Fallback to legacy profile document.
        }

        try {
          await setDoc(legacyProfileRef, payload, { merge: true })
          return
        } catch {
          // Use leads fallback to keep reporting working even with userProfiles rule restrictions.
        }

        await writeWelcomeLogFallback(payload)
      }

      const updateLastLogin = async (nameFallback = '') => {
        const updatePayload = {
          email: userEmail,
          name: firebaseUser.displayName || nameFallback || '',
          lastLoginAt: serverTimestamp(),
        }

        try {
          await updateDoc(scopedProfileRef, updatePayload)
          return
        } catch {
          // fallback below
        }

        try {
          await updateDoc(legacyProfileRef, updatePayload)
          return
        } catch {
          // Ignore update failure and use fallback write.
        }

        await writeWelcomeLogFallback(updatePayload)
      }
      const createdAt = firebaseUser.metadata?.creationTime
      const lastSignInAt = firebaseUser.metadata?.lastSignInTime
      const createdAtMs = createdAt ? new Date(createdAt).getTime() : 0
      const lastSignInMs = lastSignInAt ? new Date(lastSignInAt).getTime() : 0
      const isTrueFirstLogin = Boolean(createdAtMs && lastSignInMs && Math.abs(lastSignInMs - createdAtMs) < 2 * 60 * 1000)

      let profileSnapshot = null
      let profileData = null

      try {
        const profileRead = await readProfile()
        profileSnapshot = profileRead.snapshot
        profileData = profileSnapshot?.data?.() || null

        if (profileData?.welcomeEmailProcessed) {
          await updateLastLogin(profileData.name)
          welcomeEmailHandledByUid.current.add(uid)
          markLocallyProcessed()
          return
        }
      } catch {
        // Ignore profile read failures; fallback logic below still works.
      }

      if (!isTrueFirstLogin) {
        await writeProfile({
          ...buildCommonProfilePayload(),
          welcomeEmailProcessed: true,
          welcomeEmailSent: false,
          welcomeEmailProcessedAt: serverTimestamp(),
        })
        welcomeEmailHandledByUid.current.add(uid)
        markLocallyProcessed()
        return
      }

      try {
        const result = await sendWelcomeEmailNotification({
          name: firebaseUser.displayName || 'there',
          email: userEmail,
        })

        await writeProfile({
          ...buildCommonProfilePayload(),
          welcomeEmailProcessed: true,
          welcomeEmailSent: !result?.failed,
          welcomeEmailSentAt: !result?.failed ? serverTimestamp() : null,
          welcomeEmailProcessedAt: serverTimestamp(),
        })

        if (!result?.failed) {
          welcomeEmailHandledByUid.current.add(uid)
          markLocallyProcessed()
        }
      } catch {
        // Login flow must continue even if welcome email fails.
      }
    } finally {
      welcomeEmailInFlightByUid.current.delete(uid)
    }
  }

  useEffect(() => {
    getRedirectResult(auth).catch((error) => {
      console.warn('Google redirect sign-in failed:', error?.code || error?.message || error)
    })

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null)
        setLoading(false)
        return
      }

      const normalizedEmail = (firebaseUser.email || '').toLowerCase()
      const role = adminEmails.includes(normalizedEmail) ? 'admin' : 'user'

      setUser({ ...firebaseUser, role })
      void sendWelcomeEmailForFirstLogin(firebaseUser)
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
      const isMobile = window.matchMedia('(max-width: 768px)').matches

      if (isMobile) {
        await signInWithRedirect(auth, googleProvider)
        return null
      }

      const result = await signInWithPopup(auth, googleProvider)
      return result.user
    } catch (error) {
      const popupFallbackCodes = new Set([
        'auth/popup-blocked',
        'auth/popup-closed-by-user',
        'auth/cancelled-popup-request',
        'auth/operation-not-supported-in-this-environment',
      ])

      if (popupFallbackCodes.has(error?.code)) {
        await signInWithRedirect(auth, googleProvider)
        return null
      }

      throw error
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

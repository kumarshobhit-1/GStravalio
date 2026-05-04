import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Chrome } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useToast } from '../components/common/ToastContext'
import { getFirebaseAuthErrorMessage } from '../utils/firebaseAuthErrorMessage'
import { ADMIN_BASE_PATH } from '../constants/routes'
import './Login.css'

const Login = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    user,
    isAdmin,
    loginWithGoogle,
  } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!user) {
      return
    }

    const requestedPath = location.state?.from?.pathname

    if (isAdmin) {
      navigate(requestedPath?.startsWith(ADMIN_BASE_PATH) ? requestedPath : ADMIN_BASE_PATH, { replace: true })
      return
    }

    navigate('/', { replace: true })
  }, [isAdmin, location.state, navigate, user])

  const handleGoogleLogin = async () => {
    setIsSubmitting(true)

    try {
      const user = await loginWithGoogle()
      if (user) {
        showToast('Login successful. Welcome back!', 'success')
      } else {
        showToast('Redirecting to Google sign-in...', 'success')
      }
    } catch (authError) {
      const friendlyMessage = getFirebaseAuthErrorMessage(authError, 'Google login failed. Please try again.')
      showToast(friendlyMessage, 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Navbar />
      <div className="login-page">
        <div className="login-card">
          <div className="login-brand">
            <img src="/logo.png" alt="GsTravalio" />
          </div>

          <h1 className="login-title">Sign in to continue</h1>
          <p className="login-subtitle">
            Continue with your Google account.
          </p>

          <button type="button" className="oauth-login-btn" onClick={handleGoogleLogin} disabled={isSubmitting}>
            <Chrome size={18} />
            {isSubmitting ? 'Signing in...' : 'Login with Google'}
          </button>
          <p className="login-note">Customer and admin access are auto-assigned after login based on authorized admin emails.</p>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Login

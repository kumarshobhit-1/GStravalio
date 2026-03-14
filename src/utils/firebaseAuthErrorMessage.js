const AUTH_ERROR_MESSAGES = {
  'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-not-found': 'No account found with this email. Please sign up first.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Email or password is incorrect. Please try again.',
  'auth/too-many-requests': 'Too many attempts. Please wait a bit and try again.',
  'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
  'auth/popup-closed-by-user': 'Login popup was closed before completing sign in.',
  'auth/popup-blocked': 'Popup was blocked by your browser. Please allow popups and try again.',
  'auth/account-exists-with-different-credential': 'An account already exists with this email using another sign-in method.',
  'auth/network-request-failed': 'Network issue detected. Please check your internet and try again.',
  'auth/cancelled-popup-request': 'A sign-in popup is already open. Please complete it first.',
  'auth/operation-not-allowed': 'This sign-in method is currently disabled. Please contact support.',
  'auth/unauthorized-domain': 'This domain is not authorized in Firebase. Add it in Authentication > Settings > Authorized domains.',
  'auth/invalid-app-credential': 'Facebook app credential is invalid. Please recheck Facebook App ID/Secret in Firebase.',
  'auth/app-not-authorized': 'This app is not authorized for Firebase Auth. Verify Facebook provider setup in Firebase and Meta dashboard.',
  'auth/internal-error': 'Provider login failed due to a configuration issue. Please try again in a moment.',
}

export const getFirebaseAuthErrorMessage = (error, fallbackMessage = 'Something went wrong. Please try again.') => {
  if (!error) {
    return fallbackMessage
  }

  const code = error.code || ''

  if (AUTH_ERROR_MESSAGES[code]) {
    return AUTH_ERROR_MESSAGES[code]
  }

  const rawMessage = error.message || ''
  if (rawMessage.includes('URL blocked') || rawMessage.includes('Given URL is not allowed')) {
    return 'Facebook app redirect URL is not allowed. Add Firebase OAuth redirect URL in Meta Facebook Login settings.'
  }

  return fallbackMessage
}

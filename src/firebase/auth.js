import { initializeApp, getApps } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut, onAuthStateChanged } from 'firebase/auth'
import firebaseConfig from './config'

let app, auth, googleProvider

try {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig)
  } else {
    app = getApps()[0]
  }
  auth = getAuth(app)
  googleProvider = new GoogleAuthProvider()
  console.log('Firebase initialized successfully')
} catch (error) {
  console.error('Firebase initialization error:', error)
}

googleProvider.setCustomParameters({
  prompt: 'select_account'
})

export const signInWithGoogle = async () => {
  try {
    console.log('Starting Google Sign-In...')
    const result = await signInWithPopup(auth, googleProvider)
    console.log('Sign-In successful:', result.user)
    return { success: true, user: result.user }
  } catch (error) {
    console.error('Google Sign-In Error:', error.code, error.message)
    
    // Provide more helpful error messages
    let errorMessage = error.message
    
    if (error.code === 'auth/popup-closed-by-user') {
      errorMessage = 'Sign-in popup was closed. Please try again.'
    } else if (error.code === 'auth/popup-blocked') {
      errorMessage = 'Popup was blocked by browser. Please allow popups for this site.'
    } else if (error.code === 'auth/unauthorized-domain') {
      errorMessage = 'This domain is not authorized. Add localhost to Firebase authorized domains.'
    } else if (error.code === 'auth/cancelled-popup-request') {
      errorMessage = 'Only one popup request allowed at a time.'
    }
    
    return { success: false, error: errorMessage }
  }
}

export const signOut = async () => {
  try {
    await firebaseSignOut(auth)
    return { success: true }
  } catch (error) {
    console.error('Sign Out Error:', error)
    return { success: false, error: error.message }
  }
}

export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback)
}

export { app as firebaseApp }
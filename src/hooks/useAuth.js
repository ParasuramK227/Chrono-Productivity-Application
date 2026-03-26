import { useEffect, useState, useRef } from 'react'
import { useStore } from '../store/useStore'
import { signInWithGoogle, signOut, onAuthChange } from '../firebase/auth'
import { subscribeToSettings, updateSettings } from '../firebase/db'

export const useAuth = () => {
  const { user, setUser, settings, setSettings, setIsLoading, initializeTheme } = useStore()
  const [authLoading, setAuthLoading] = useState(true)
  const isLoggingIn = useRef(false)
  
  useEffect(() => {
    console.log('Setting up auth state listener')
    
    // Fallback timeout in case onAuthChange doesn't fire (e.g. Firebase init delay)
    const fallbackTimeout = setTimeout(() => {
      console.log('Fallback timeout - setting loading to false')
      setUser(null)
      setSettings({ theme: 'verdant', displayName: '', defaultView: 'home' })
      initializeTheme()
      setIsLoading(false)
      setAuthLoading(false)
    }, 3000)
    
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      console.log('Auth state changed:', firebaseUser ? 'user logged in' : 'no user')
      clearTimeout(fallbackTimeout)
      isLoggingIn.current = false
      
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL
        })
        
        const unsubSettings = subscribeToSettings(firebaseUser.uid, (settingsData) => {
          if (settingsData && settingsData.theme) {
            setSettings(settingsData)
          } else {
            setSettings({ theme: 'verdant', displayName: '', defaultView: 'home' })
          }
          initializeTheme()
          setIsLoading(false)
          setAuthLoading(false)
          unsubSettings()
        })
      } else {
        setUser(null)
        setSettings({ theme: 'verdant', displayName: '', defaultView: 'home' })
        initializeTheme()
        setIsLoading(false)
        setAuthLoading(false)
      }
    })
    
    return () => {
      clearTimeout(fallbackTimeout)
      unsubscribe()
    }
  }, [])
  
  const login = async () => {
    console.log('Login called, isLoggingIn:', isLoggingIn.current)
    if (isLoggingIn.current) {
      console.log('Already signing in, skipping...')
      return { success: false, error: 'Already signing in' }
    }
    
    isLoggingIn.current = true
    setAuthLoading(true)
    
    // Reset loading after 15 seconds in case onAuthStateChanged doesn't fire
    const timeout = setTimeout(() => {
      console.log('Login timeout - resetting loading state')
      isLoggingIn.current = false
      setAuthLoading(false)
    }, 15000)
    
    try {
      const result = await signInWithGoogle()
      console.log('Login result:', result)
      if (!result.success) {
        clearTimeout(timeout)
        isLoggingIn.current = false
      }
      return result
    } catch (error) {
      console.error('Login error:', error)
      clearTimeout(timeout)
      isLoggingIn.current = false
      return { success: false, error: error.message }
    }
  }
  
  const logout = async () => {
    await signOut()
  }
  
  const updateUserSettings = async (newSettings) => {
    if (!user) return
    await updateSettings(user.uid, newSettings)
    setSettings(newSettings)
  }
  
  return {
    user,
    loading: authLoading,
    login,
    logout,
    updateSettings: updateUserSettings,
    settings
  }
}

export default useAuth
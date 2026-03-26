import { useState } from 'react'
import { useStore } from './store/useStore'
import { useAuth } from './hooks/useAuth'
import { useTasks } from './hooks/useTasks'
import Sidebar from './components/Sidebar'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import Calendar from './pages/Calendar'
import Analytics from './pages/Analytics'
import Recurring from './pages/Recurring'
import Settings from './pages/Settings'
import './styles/globals.css'

const App = () => {
  const { currentView, isLoading } = useStore()
  const { user, loading: authLoading, login } = useAuth()
  const { tasks } = useTasks()
  const [loginError, setLoginError] = useState(null)

  const hasRecurringTasks = tasks.some(t => t.recurring && t.status !== 'stopped')
  
  const getDefaultView = () => {
    if (hasRecurringTasks) return 'recurring'
    return 'home'
  }
  
  const effectiveView = currentView || getDefaultView()

  const handleLogin = async () => {
    setLoginError(null)
    const result = await login()
    if (!result.success) {
      setLoginError(result.error || 'Sign-in failed')
    }
  }
  
  const renderView = () => {
    switch (effectiveView) {
      case 'home':
        return <Home />
      case 'calendar':
        return <Calendar />
      case 'analytics':
        return <Analytics />
      case 'recurring':
        return <Recurring />
      case 'settings':
        return <Settings />
      default:
        return <Home />
    }
  }
  
  // Show loading only briefly at start
  if (authLoading && isLoading && !user) {
    return (
      <div className="h-screen w-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 style={{ color: 'var(--accent)' }}>CHRONOS</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>Loading...</p>
        </div>
      </div>
    )
  }
  
  if (!user) {
    return (
      <div className="h-screen w-screen bg-bg flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <h1 className="font-display text-4xl font-bold mb-2" style={{ color: 'var(--accent)' }}>
            CHRONOS
          </h1>
          <p className="font-body text-text-secondary mb-8">
            Your personal productivity companion
          </p>
          <div className="bg-surface border border-border rounded-lg p-6">
            <p className="font-body text-sm text-text-secondary mb-4">
              Sign in with Google to sync your tasks across devices
            </p>
            <button 
              onClick={handleLogin}
              className="btn-primary"
            >
              Sign in with Google
            </button>
            {loginError && (
              <p className="text-danger text-sm mt-2">{loginError}</p>
            )}
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex h-screen bg-bg">
      <Sidebar />
      <main className="flex-1 main-content overflow-y-auto">
        {renderView()}
      </main>
      <BottomNav />
    </div>
  )
}

export default App
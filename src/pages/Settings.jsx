import { useState } from 'react'
import { LogOut, Trash2, User, Bell, Moon, Globe, Save } from 'lucide-react'
import ThemePicker from '../components/ThemePicker'
import { useAuth } from '../hooks/useAuth'
import { clearAllData } from '../firebase/db'

const Settings = () => {
  const { user, logout, updateSettings, settings } = useAuth()
  const [displayName, setDisplayName] = useState(settings.displayName || '')
  const [defaultView, setDefaultView] = useState(settings.defaultView || 'home')
  const [showConfirmClear, setShowConfirmClear] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(settings.notificationsEnabled || false)
  
  const handleSaveName = async () => {
    setIsSaving(true)
    await updateSettings({ displayName })
    setTimeout(() => setIsSaving(false), 500)
  }
  
  const handleClearData = async () => {
    if (user) {
      await clearAllData(user.uid)
      setShowConfirmClear(false)
    }
  }
  
  return (
    <div className="max-w-xl mx-auto">
      <h1 className="font-display text-2xl font-bold mb-6">Settings</h1>
      
      <div className="space-y-6">
        <div className="bg-surface border border-border rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-text-muted mb-4">PROFILE</h2>
          <div className="flex items-center gap-4">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt="Profile" 
                className="w-16 h-16 rounded-full border-2 border-[var(--accent)]"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center border-2 border-[var(--accent)]">
                <User size={24} className="text-[var(--accent)]" />
              </div>
            )}
            <div className="flex-1">
              <p className="font-body text-sm text-text-secondary">{user?.email}</p>
              {user?.displayName && (
                <p className="font-body text-text-primary">{user.displayName}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-text-muted mb-3">DISPLAY NAME</h2>
          <div className="flex gap-2">
            <input
              type="text"
              className="input-field flex-1"
              placeholder="Enter your name"
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
            />
            <button
              onClick={handleSaveName}
              disabled={isSaving}
              className="px-4 py-2 bg-[var(--accent)] text-black font-semibold rounded-lg text-sm flex items-center gap-2"
            >
              <Save size={16} />
              {isSaving ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-text-muted mb-3">THEME</h2>
          <ThemePicker large />
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-text-muted mb-3">DEFAULT VIEW</h2>
          <div className="flex gap-2">
            <button
              className={`flex-1 py-2 rounded-lg font-body text-sm transition-all ${
                defaultView === 'home' 
                  ? 'border-2 border-[var(--accent)] text-[var(--accent)] font-semibold' 
                  : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-transparent hover:border-[var(--accent)]'
              }`}
              onClick={() => {
                setDefaultView('home')
                updateSettings({ defaultView: 'home' })
              }}
            >
              This Week
            </button>
            <button
              className={`flex-1 py-2 rounded-lg font-body text-sm transition-all ${
                defaultView === 'calendar' 
                  ? 'border-2 border-[var(--accent)] text-[var(--accent)] font-semibold' 
                  : 'bg-surface-elevated text-text-secondary hover:text-text-primary border border-transparent hover:border-[var(--accent)]'
              }`}
              onClick={() => {
                setDefaultView('calendar')
                updateSettings({ defaultView: 'calendar' })
              }}
            >
              Calendar
            </button>
          </div>
        </div>
        
        <div className="bg-surface border border-border rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-text-muted mb-3">NOTIFICATIONS</h2>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Bell size={18} className="text-text-secondary" />
              <span className="font-body text-sm">Push Notifications</span>
            </div>
            <button 
              onClick={() => {
                const newValue = !notificationsEnabled
                setNotificationsEnabled(newValue)
                updateSettings({ notificationsEnabled: newValue })
              }}
              className={`w-10 h-5 rounded-full border transition-all ${notificationsEnabled ? 'border-[var(--accent)]' : 'border-surface-elevated'}`}
            >
              <div className={`w-4 h-4 rounded-full transition-transform ${notificationsEnabled ? 'bg-[var(--accent)] translate-x-5' : 'bg-text-muted translate-x-0.5'}`} />
            </button>
          </div>
        </div>
        
        <div className="bg-surface border border-danger/30 rounded-lg p-4">
          <h2 className="font-body text-xs tracking-[0.15em] text-danger mb-3">DANGER ZONE</h2>
          
          {!showConfirmClear ? (
            <button
              onClick={() => setShowConfirmClear(true)}
              className="flex items-center gap-2 text-danger font-body text-sm hover:underline"
            >
              <Trash2 size={16} />
              Clear all data
            </button>
          ) : (
            <div className="space-y-3">
              <p className="font-body text-sm text-text-secondary">
                Are you sure? This will delete all tasks and progress.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleClearData}
                  className="px-4 py-2 bg-danger text-white rounded-lg font-body text-sm"
                >
                  Yes, clear everything
                </button>
                <button
                  onClick={() => setShowConfirmClear(false)}
                  className="px-4 py-2 bg-surface-elevated text-text-secondary rounded-lg font-body text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
        
        <button
          onClick={logout}
          className="flex items-center justify-center gap-2 w-full py-3 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-all font-body text-sm"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Settings
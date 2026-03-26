import { Home, Plus, Calendar, BarChart3, Settings } from 'lucide-react'
import { useStore } from '../store/useStore'

const BottomNav = () => {
  const { currentView, setCurrentView } = useStore()
  
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'add', icon: Plus, label: 'Add' },
    { id: 'calendar', icon: Calendar, label: 'Calendar' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ]
  
  return (
    <nav className="bottom-nav">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = currentView === item.id || (item.id === 'home' && currentView === 'home')
        
        return (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className="flex flex-col items-center gap-1 p-2"
            style={{ color: isActive ? 'var(--accent)' : 'var(--text-secondary)' }}
          >
            <Icon size={22} fill={isActive ? 'var(--accent)' : 'none'} />
            <span className="font-body text-[10px]">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
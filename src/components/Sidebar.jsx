import { Home, Plus, Repeat, Calendar, BarChart3, Settings } from 'lucide-react'
import { useStore } from '../store/useStore'
import ThemePicker from './ThemePicker'

const Sidebar = () => {
  const { user, currentView, setCurrentView } = useStore()
  
  const navItems = [
    { id: 'home', label: 'This Week', icon: Home },
    { id: 'add', label: 'Add Task', icon: Plus },
    { id: 'recurring', label: 'Recurring', icon: Repeat },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]
  
  const handleNavClick = (id) => {
    setCurrentView(id === 'home' ? 'home' : id)
  }
  
  return (
    <div className="sidebar">
      <div className="sidebar-logo">CHRONOS</div>
      
      {user && (
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
          <img 
            src={user.photoURL || 'https://via.placeholder.com/36'} 
            alt="Profile" 
            className="w-9 h-9 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user.displayName}</p>
            <p className="text-xs text-text-muted truncate">{user.email}</p>
          </div>
        </div>
      )}
      
      <nav className="flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>
      
      <div className="pt-4 border-t border-border">
        <p className="text-[10px] text-text-muted uppercase mb-2">Theme</p>
        <ThemePicker />
      </div>
    </div>
  )
}

export default Sidebar
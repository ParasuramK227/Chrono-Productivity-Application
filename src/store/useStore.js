import { create } from 'zustand'
import { DEFAULT_THEME, getThemeRGB, getThemeAccent } from '../constants/themes'

const applyTheme = (themeKey, customAccent = null) => {
  let accent, rgb
  if (themeKey === 'custom' && customAccent) {
    accent = customAccent
    const rgbMatch = customAccent.match(/\d+/g)
    rgb = rgbMatch ? rgbMatch.slice(0, 3).join(', ') : '53, 255, 105'
  } else {
    accent = getThemeAccent(themeKey)
    rgb = getThemeRGB(themeKey)
  }
  document.documentElement.style.setProperty('--accent', accent)
  document.documentElement.style.setProperty('--accent-rgb', rgb)
  document.documentElement.style.setProperty('--accent-glow', `rgba(${rgb}, 0.18)`)
}

export const useStore = create((set, get) => ({
  user: null,
  tasks: [],
  dailyLogs: {},
  settings: {
    theme: DEFAULT_THEME,
    customAccent: null,
    displayName: '',
    defaultView: 'home'
  },
  currentView: 'home',
  isLoading: true,
  
  setUser: (user) => set({ user }),
  
  setTasks: (tasks) => set({ tasks }),
  
  setDailyLogs: (logs) => set({ dailyLogs: logs }),
  
  setSettings: (settings) => {
    const themeKey = settings.theme || get().settings.theme || 'verdant'
    const customAccent = settings.customAccent !== undefined ? settings.customAccent : get().settings.customAccent
    applyTheme(themeKey, customAccent)
    set({ settings: { ...get().settings, ...settings, theme: themeKey, customAccent } })
  },
  
  setCurrentView: (view) => set({ currentView: view }),
  
  setIsLoading: (loading) => set({ isLoading: loading }),
  
  addTask: (task) => set((state) => ({ 
    tasks: [...state.tasks, task] 
  })),
  
  updateTask: (taskId, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
  })),
  
  deleteTask: (taskId) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== taskId)
  })),
  
  toggleTaskCompletion: (taskId, date) => {
    const state = get()
    const log = state.dailyLogs[date] || {}
    const completion = log.taskCompletion || {}
    const currentStatus = completion[taskId] || false
    
    const newLogs = {
      ...state.dailyLogs,
      [date]: {
        ...log,
        taskCompletion: {
          ...completion,
          [taskId]: !currentStatus
        }
      }
    }
    set({ dailyLogs: newLogs })
  },
  
  initializeTheme: () => {
    const state = get()
    applyTheme(state.settings.theme, state.settings.customAccent)
  }
}))

export default useStore
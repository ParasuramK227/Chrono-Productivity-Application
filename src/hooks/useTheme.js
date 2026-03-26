import { useStore } from '../store/useStore'
import { THEMES } from '../constants/themes'

export const useTheme = () => {
  const { settings, setSettings } = useStore()
  
  const currentTheme = settings.theme || 'verdant'
  const customAccent = settings.customAccent || null
  
  const currentAccent = customAccent || THEMES[currentTheme]?.accent || THEMES.verdant.accent
  
  const setTheme = async (themeKey) => {
    if (THEMES[themeKey] || themeKey === 'custom') {
      setSettings({ theme: themeKey })
    }
  }
  
  const setCustomAccent = (color) => {
    setSettings({ customAccent: color, theme: 'custom' })
  }
  
  const saveCustomTheme = async (color) => {
    await setSettings({ theme: 'custom', customAccent: color })
  }
  
  const themeOptions = Object.entries(THEMES).map(([key, value]) => ({
    key,
    ...value
  }))
  
  return {
    currentTheme,
    customAccent,
    currentAccent,
    setTheme,
    setCustomAccent,
    saveCustomTheme,
    themeOptions
  }
}

export default useTheme
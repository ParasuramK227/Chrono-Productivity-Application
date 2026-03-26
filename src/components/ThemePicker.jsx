import { useStore } from '../store/useStore'
import { useAuth } from '../hooks/useAuth'

const ThemePicker = ({ large = false }) => {
  const settings = useStore((state) => state.settings)
  const setSettings = useStore((state) => state.setSettings)
  const { updateSettings, user } = useAuth()
  
  const currentTheme = settings?.theme || 'verdant'
  const customAccent = settings?.customAccent || null
  
  const presetColors = [
    { key: 'verdant', color: '#35FF69', name: 'Verdant' },
    { key: 'neonblue', color: '#35CFFF', name: 'Neon Blue' },
    { key: 'solar', color: '#FF9135', name: 'Solar' },
    { key: 'ultraviolet', color: '#A335FF', name: 'Ultraviolet' },
    { key: 'crimson', color: '#FF3535', name: 'Crimson' }
  ]
  
  const handleColorSelect = async (preset) => {
    const newSettings = { theme: preset.key, customAccent: null }
    setSettings(newSettings)
    if (user) {
      await updateSettings(newSettings)
    }
  }
  
  return (
    <div className="flex gap-2">
      {presetColors.map((preset) => (
        <button
          key={preset.key}
          onClick={() => handleColorSelect(preset)}
          className={`theme-dot ${currentTheme === preset.key && !customAccent ? 'active' : ''}`}
          style={{ backgroundColor: preset.color }}
          title={preset.name}
        />
      ))}
    </div>
  )
}

export default ThemePicker
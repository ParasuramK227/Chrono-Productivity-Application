export const THEMES = {
  verdant:      { name: 'Verdant',      accent: '#35FF69', rgb: '53, 255, 105' },
  neonblue:     { name: 'Neon Blue',    accent: '#35CFFF', rgb: '53, 207, 255' },
  solar:        { name: 'Solar',        accent: '#FF9135', rgb: '255, 145, 53'  },
  ultraviolet:  { name: 'Ultraviolet',  accent: '#A335FF', rgb: '163, 53, 255' },
  crimson:      { name: 'Crimson',      accent: '#FF3535', rgb: '255, 53, 53' },
}

export const DEFAULT_THEME = 'verdant'

export const getThemeRGB = (themeKey) => {
  const theme = THEMES[themeKey]
  if (!theme) return THEMES.verdant.rgb
  return theme.rgb
}

export const getThemeAccent = (themeKey) => {
  const theme = THEMES[themeKey]
  if (!theme) return THEMES.verdant.accent
  return theme.accent
}
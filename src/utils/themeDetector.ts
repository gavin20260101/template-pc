import { applyTheme } from '@/theme/index'

const THEME_KEY = 'theme-mode'

export type ThemeMode = 'light' | 'dark' | 'auto'

export const getStoredTheme = (): ThemeMode => {
  return (localStorage.getItem(THEME_KEY) as ThemeMode) || 'auto'
}

export const setStoredTheme = (mode: ThemeMode): void => {
  localStorage.setItem(THEME_KEY, mode)
}

export const isDarkMode = (): boolean => {
  const stored = getStoredTheme()
  if (stored === 'dark') return true
  if (stored === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const detectSystemTheme = (): 'light' | 'dark' => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const applyAutoTheme = (): void => {
  const stored = getStoredTheme()
  const themeName = stored === 'auto'
    ? (detectSystemTheme() === 'dark' ? 'dark' : 'default')
    : (stored === 'dark' ? 'dark' : 'default')

  applyTheme(themeName)
}

let mediaQuery: MediaQueryList | null = null

export const initThemeDetector = (): void => {
  applyAutoTheme()

  mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const handleChange = (e: MediaQueryListEvent) => {
    const stored = getStoredTheme()
    if (stored === 'auto') {
      applyAutoTheme()
    }
  }

  mediaQuery.addEventListener('change', handleChange)
}

export const toggleTheme = (): void => {
  const current = isDarkMode()
  const newMode: ThemeMode = current ? 'light' : 'dark'
  setStoredTheme(newMode)
  applyAutoTheme()
}

export const setThemeMode = (mode: ThemeMode): void => {
  setStoredTheme(mode)
  applyAutoTheme()
}

export const cleanupThemeDetector = (): void => {
  if (mediaQuery) {
    mediaQuery.removeEventListener('change', () => {})
    mediaQuery = null
  }
}
/**
 * 主题配置入口
 * 将 colors.ts 的颜色应用到项目中
 */
import colors from './colors'

export type ThemeName = 'base' | 'default' | 'dark'

export type ThemeColors = typeof colors.base & typeof colors.default & typeof colors.dark

/**
 * 获取当前主题配置
 * @param themeName 主题名称，默认为 'default'
 */
export const getThemeColors = (themeName: ThemeName = 'default'): ThemeColors => {
  const base = colors.base || {}
  const target = colors[themeName] || colors.default
  return {
    ...base,
    ...target,
  } as ThemeColors
}

/**
 * 应用主题到 CSS 变量
 */
export const applyTheme = (themeName: ThemeName = 'default'): void => {
  const theme = getThemeColors(themeName)
  const root = document.documentElement

  Object.entries(theme).forEach(([key, value]) => {
    const cssVarName = `--theme-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`
    root.style.setProperty(cssVarName, String(value || ''))
  })

  root.style.setProperty('--el-color-primary', String(theme.primary || theme.btnPrimary || ''))
  root.style.setProperty('--el-color-success', String(theme.success || ''))
  root.style.setProperty('--el-color-error', String(theme.error || ''))
  root.style.setProperty('--el-color-danger', String(theme.btnDanger || ''))
  root.style.setProperty('--el-text-color-primary', String(theme.textPrimary || ''))
  root.style.setProperty('--el-border-color', String(theme.borderColor || ''))
  root.style.setProperty('--el-bg-color', String(theme.backgroundPrimary || ''))
}

export default colors
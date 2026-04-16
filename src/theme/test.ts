/**
 * 主题颜色测试工具
 * 用于验证 colors.ts 中的变量是否正确应用
 */

import { getThemeColors } from '@/theme'

/**
 * 检查 CSS 变量是否已正确设置
 */
export const checkThemeVariables = () => {
  const root = document.documentElement
  const computedStyle = getComputedStyle(root)

  const variables = [
    '--theme-primary',
    '--theme-btn-primary',
    '--theme-success',
    '--theme-error',
    '--theme-text-primary',
    '--theme-border-color',
    '--el-color-primary',
  ]

  const results: Record<string, string> = {}

  variables.forEach(varName => {
    const value = computedStyle.getPropertyValue(varName).trim()
    results[varName] = value || '未设置'
  })

  return results
}

/**
 * 打印主题配置信息
 */
export const printThemeInfo = () => {
  console.group('🎨 主题配置信息')

  console.log('📦 colors.ts 配置:')
  const colors = getThemeColors('default')
  console.table(colors)

  console.log('🔧 CSS 变量状态:')
  const cssVars = checkThemeVariables()
  console.table(cssVars)

  console.groupEnd()
}

// 在开发环境下自动打印主题信息
if (import.meta.env.DEV) {
  setTimeout(() => {
    printThemeInfo()
  }, 1000)
}

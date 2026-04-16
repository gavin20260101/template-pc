import { createI18n } from 'vue-i18n'
import { merge } from 'lodash'
import appConfig from '@/utils/config'

import zhCN from './language/zh-CN.json'
import enUS from './language/en-US.json'
import esES from './language/es-ES.json'
import id from './language/id.json'
import ja from './language/ja.json'
import ko from './language/ko.json'
import th from './language/th.json'
import vi from './language/vi.json'

type MessageType = typeof zhCN

const langFiles: Record<string, MessageType> = {
  'zh-CN': zhCN,
  'en-US': enUS,
  'es-ES': esES,
  'id': id,
  'ja': ja,
  'ko': ko,
  'th': th,
  'vi': vi,
}

const messages: Record<string, MessageType> = {}

for (const name in langFiles) {
  const langName = name as string
  const customI18n = appConfig?.i18n as any
  if (customI18n && customI18n[langName]) {
    messages[langName] = merge({}, langFiles[langName], customI18n[langName])
  } else {
    messages[langName] = langFiles[langName]
  }
}

export const languageList = [
  { code: 'zh-CN', name: '简体中文', text: '简体中文', flag: 'cn' },
  { code: 'en-US', name: '英语', text: 'English', flag: 'us' },
  { code: 'es-ES', name: '西班牙语', text: 'Español', flag: 'es' },
  { code: 'id', name: '印尼语', text: 'Bahasa Indonesia', flag: 'id' },
  { code: 'ja', name: '日语', text: '日本語', flag: 'jp' },
  { code: 'ko', name: '韩语', text: '한국인', flag: 'kr' },
  { code: 'th', name: '泰语', text: 'แบบไทย', flag: 'th' },
  { code: 'vi', name: '越南语', text: 'Tiếng Việt', flag: 'vn' },
]

export const defaultLangList = languageList.filter((item) => {
  if (!appConfig.languageList) return true
  return appConfig.languageList?.some((v: string) => v === item.code)
})

const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || appConfig.defaultLanguage || 'zh-CN',
  fallbackLocale: 'zh-CN',
  globalInjection: true,
  silentTranslationWarn: true,
  warnHtmlMessage: false,
  messages,
})

export { i18n }
export default i18n
import zhCN from '@/i18n/language/zh-CN.json'

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends (infer U)[]
    ? DeepPartial<U>[]
    : T[P] extends readonly (infer X)[]
      ? readonly DeepPartial<X>[]
      : DeepPartial<T[P]>
}

export type LangKey = keyof {
  'zh-CN': string
  'en-US': string
  'es-ES': string
  'zh-TW': string
  'ja-JP': string
  'ko-KR': string
  'fr-FR': string
  'de-DE': string
  'pt-BR': string
  'ru-RU': string
  'id': string
  'th': string
  'vi': string
  'ms': string
}

type TransProps = DeepPartial<typeof zhCN>

type I18nType = {
  [key in LangKey]?: TransProps
}

export enum PlatformType {
  default = 'default',
  dark = 'dark',
}

interface RequireConfigType {
  version: string
  defaultLanguage: LangKey
  platformType: `${PlatformType}`
}

interface ConfigType {
  appKey: string
  appName: string
  logoImg: string
  favicon: string
  currencySymbol: string
  languageList: LangKey[]
  moneyDecimal: number
  thousandDigit: boolean
  decimalSymbol: string
  thousandSymbol: string
  moneyRatio: number
  moneySymbol: string
  isCommaAndDecimalExchange: boolean
  isMoneySymbolInFront: boolean
  isNeedLogin: boolean
  isShowInviteMenu: boolean
  i18n: I18nType
}

export type ConfigProps = Partial<ConfigType> & Required<RequireConfigType>
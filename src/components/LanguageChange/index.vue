<template>
  <el-dropdown @command="handleCommand" trigger="click">
    <div class="language-selector">
      <span class="flag">{{ currentFlag }}</span>
      <span class="text">{{ currentText }}</span>
      <el-icon class="el-icon--right">
        <arrow-down />
      </el-icon>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="lang in availableLanguages"
          :key="lang.code"
          :command="lang.code"
          :class="{ 'is-active': currentLocale === lang.code }"
        >
          <span class="flag">{{ getFlagEmoji(lang.flag) }}</span>
          <span class="text">{{ lang.text }}</span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowDown } from '@element-plus/icons-vue'
import { languageList as defaultLanguageList } from '@/i18n/index'
import appConfig from '@/utils/config'

interface Language {
  code: string
  name: string
  text: string
  flag: string
}

const { locale } = useI18n()

const languageList: Language[] = defaultLanguageList.filter((item) => {
  if (!appConfig.languageList) return true
  return appConfig.languageList?.some((v: string) => v === item.code)
})

const availableLanguages = computed(() => languageList)

const currentLocale = computed(() => locale.value)

const currentLanguage = computed(() => {
  return languageList.find((l) => l.code === currentLocale.value) || languageList[0]
})

const currentFlag = computed(() => getFlagEmoji(currentLanguage.value?.flag || 'cn'))
const currentText = computed(() => currentLanguage.value?.text || '中文')

const getFlagEmoji = (flag: string): string => {
  const flagMap: Record<string, string> = {
    cn: '🇨🇳',
    us: '🇺🇸',
    es: '🇪🇸',
    jp: '🇯🇵',
    kr: '🇰🇷',
    th: '🇹🇭',
    vi: '🇻🇳',
    id: '🇮🇩',
    hk: '🇭🇰',
    de: '🇩🇪',
    fr: '🇫🇷',
    ru: '🇷🇺',
    pt: '🇵🇹',
    MY: '🇲🇾',
  }
  return flagMap[flag] || '🌐'
}

const handleCommand = (code: string) => {
  locale.value = code
  localStorage.setItem('locale', code)
}
</script>

<style scoped>
.language-selector {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.language-selector:hover {
  background-color: var(--el-fill-color-light);
}

.flag {
  font-size: 18px;
}

.text {
  font-size: 14px;
  color: var(--el-text-color-primary);
}

:deep(.el-dropdown-menu__item) {
  display: flex;
  align-items: center;
  gap: 8px;
}

:deep(.el-dropdown-menu__item.is-active) {
  background-color: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
}
</style>
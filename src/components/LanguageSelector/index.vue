<template>
  <el-dropdown @command="handleLanguageChange" trigger="click">
    <span class="language-selector">
      <el-icon class="mr-1"><Operation /></el-icon>
      <span>{{ currentLanguageName }}</span>
      <el-icon class="ml-1"><ArrowDown /></el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="lang in languages"
          :key="lang.code"
          :command="lang.code"
          :class="{ 'is-active': currentLocale === lang.code }"
        >
          <span class="language-item">
            <span class="flag">{{ lang.flag }}</span>
            <span>{{ lang.name }}</span>
          </span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Operation, ArrowDown } from '@element-plus/icons-vue'

interface Language {
  code: string
  name: string
  flag: string
}

const languages: Language[] = [
  { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
  { code: 'en-US', name: 'English', flag: '🇺🇸' },
  { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
]

const { locale } = useI18n()

const currentLocale = computed(() => locale.value)

const currentLanguageName = computed(() => {
  const lang = languages.find((l) => l.code === currentLocale.value)
  return lang ? lang.name : 'English'
})

const handleLanguageChange = (langCode: string) => {
  locale.value = langCode
  localStorage.setItem('locale', langCode)
  // 刷新页面以应用新语言
  window.location.reload()
}
</script>

<style scoped>
.language-selector {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  transition: all 0.3s;
  color: #606266;
}

.language-selector:hover {
  background-color: #f5f7fa;
  color: #409eff;
}

.language-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.flag {
  font-size: 18px;
}

:deep(.el-dropdown-menu__item.is-active) {
  color: #409eff;
  background-color: #ecf5ff;
}
</style>

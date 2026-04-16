<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { languageList } from '@/i18n'

const count = ref(0)
const { locale, t } = useI18n()

const handleLanguageChange = (lang: string) => {
  locale.value = lang
  localStorage.setItem('locale', lang)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <!-- Language Switcher -->
      <div class="flex justify-end mb-4">
        <el-dropdown @command="handleLanguageChange" trigger="click">
          <el-button circle class="language-switcher">
            <span class="text-xl">🌐</span>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                v-for="lang in languageList"
                :key="lang.code"
                :command="lang.code"
                :class="{ 'is-active': locale === lang.code }"
              >
                <span class="mr-2">{{ lang.flag === 'id' ? '🇮🇩' : lang.flag === 'jp' ? '🇯🇵' : lang.flag === 'kr' ? '🇰🇷' : lang.flag === 'th' ? '🇹🇭' : lang.flag === 'vn' ? '🇻🇳' : lang.flag === 'cn' ? '🇨🇳' : lang.flag === 'us' ? '🇺🇸' : lang.flag === 'es' ? '🇪🇸' : '🌐' }}</span>
                <span>{{ lang.text }}</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <h1 class="text-4xl font-bold text-center mb-8 text-gray-800">
        {{ t('app.title') }}
      </h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Element Plus 示例 -->
        <el-card class="box-card">
          <template #header>
            <div class="card-header">
              <span class="font-semibold">{{ t('components.elementPlus') }}</span>
            </div>
          </template>
          <div class="space-y-4">
            <el-button type="primary" @click="count++">
              {{ t('app.clickCount') }}: {{ count }}
            </el-button>
            <el-input v-model="count" :placeholder="t('app.placeholder')" />
          </div>
        </el-card>

        <!-- Vant 示例 -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="font-semibold mb-4">{{ t('components.vant') }}</h3>
          <van-button type="primary" block @click="count++">
            {{ t('components.vantButton') }}: {{ count }}
          </van-button>
        </div>
      </div>

      <div class="mt-8 text-center text-gray-600">
        <p>✅ {{ t('features.vue') }}</p>
        <p>✅ {{ t('features.elementPlus') }}</p>
        <p>✅ {{ t('features.vant') }}</p>
        <p>✅ {{ t('features.tailwind') }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.language-switcher {
  transition: all 0.3s ease;
}

.language-switcher:hover {
  transform: scale(1.1);
}

.is-active {
  background-color: #ecf5ff;
  color: #409eff;
  font-weight: bold;
}
</style>

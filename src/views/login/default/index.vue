<script setup lang="ts">
import { useLogin } from '../useLogin'
import { useI18n } from 'vue-i18n'
import LanguageSelector from '@/components/LanguageSelector/index.vue'

const { t } = useI18n()

// 使用业务逻辑composable
const {
  activeTab,
  formRef,
  formData,
  remember,
  rules,
  submitLoading,
  btnDisabled,
  showPassword,
  handleLogin,
  toRegister,
  toForgotPassword,
} = useLogin()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- 语言切换器 - 右上角 -->
    <div class="absolute top-4 right-4">
      <LanguageSelector />
    </div>

    <div class="w-full max-w-md">
      <el-card class="login-card shadow-2xl">
        <template #header>
          <div class="text-center">
            <h2 class="text-3xl font-bold text-gray-800">{{ t('login.title') }}</h2>
          </div>
        </template>

        <el-tabs v-model="activeTab" class="login-tabs">
          <!-- 用户名登录 -->
          <el-tab-pane :label="t('login.yhm')" name="username">
            <el-form
              ref="formRef"
              :model="formData"
              :rules="rules"
              label-position="top"
              class="space-y-4"
            >
              <el-form-item :label="t('login.yhm')" prop="username">
                <el-input
                  v-model="formData.username"
                  :placeholder="t('login.qsryhm')"
                  size="large"
                  clearable
                />
              </el-form-item>

              <el-form-item :label="t('login.password')" prop="password">
                <el-input
                  v-model="formData.password"
                  :type="showPassword ? 'text' : 'password'"
                  :placeholder="t('login.qsrmm')"
                  size="large"
                  show-password
                  @keyup.enter="handleLogin"
                />
              </el-form-item>

              <div class="flex items-center justify-between">
                <el-checkbox v-model="remember">
                  {{ t('login.remember') }}
                </el-checkbox>
                <el-link type="primary" underline="never" @click="toForgotPassword">
                  {{ t('login.forgot') }}
                </el-link>
              </div>

              <el-button
                type="primary"
                size="large"
                class="w-full"
                :disabled="btnDisabled"
                :loading="submitLoading"
                @click="handleLogin"
              >
                {{ t('login.submit') }}
              </el-button>
            </el-form>
          </el-tab-pane>

          <!-- 邮箱登录 -->
          <el-tab-pane :label="t('login.yx')" name="email">
            <el-form
              ref="formRef"
              :model="formData"
              :rules="rules"
              label-position="top"
              class="space-y-4"
            >
              <el-form-item :label="t('login.yx')" prop="email">
                <el-input
                  v-model="formData.email"
                  :placeholder="t('login.qsryxdz')"
                  size="large"
                  clearable
                />
              </el-form-item>

              <el-form-item :label="t('login.password')" prop="emailPassword">
                <el-input
                  v-model="formData.emailPassword"
                  :type="showPassword ? 'text' : 'password'"
                  :placeholder="t('login.qsrmm')"
                  size="large"
                  show-password
                  @keyup.enter="handleLogin"
                />
              </el-form-item>

              <div class="flex items-center justify-between">
                <el-checkbox v-model="remember">
                  {{ t('login.remember') }}
                </el-checkbox>
                <el-link type="primary" underline="never" @click="toForgotPassword">
                  {{ t('login.forgot') }}
                </el-link>
              </div>

              <el-button
                type="primary"
                size="large"
                class="w-full"
                :disabled="btnDisabled"
                :loading="submitLoading"
                @click="handleLogin"
              >
                {{ t('login.submit') }}
              </el-button>
            </el-form>
          </el-tab-pane>
        </el-tabs>

        <div class="mt-6 text-center text-sm text-btnDanger">
          {{ t('login.noAccount') }}
          <el-link type="primary" underline="never" class="ml-1 " @click="toRegister">
            {{ t('login.register') }}
          </el-link>
        </div>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.login-card {
  border-radius: 16px;
  overflow: hidden;
}

:deep(.el-card__header) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px 20px;
}

:deep(.el-card__body) {
  padding: 40px 30px;
}

.login-tabs {
  margin-bottom: 20px;
}

:deep(.el-tabs__nav-wrap::after) {
  display: none;
}
</style>

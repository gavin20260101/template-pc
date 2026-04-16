import { ref, reactive, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import type { loginFormField } from '../../types/user'
import type { FormInstance, FormRules } from 'element-plus'

/**
 * 登录页面业务逻辑
 * 参考coin-h5的useLogin.ts模式
 */
export const useLogin = () => {
  const router = useRouter()
  const route = useRoute()
  const { t } = useI18n()
  const userStore = useUserStore()

  // 当前激活的tab
  const activeTab = ref('username')

  // 表单引用
  const formRef = ref<FormInstance>()

  // 表单数据
  const formData = reactive<loginFormField>({
    email: '',
    username: '',
    emailPassword: '',
    password: '',
  })

  // 监听tab切换，清空其他tab的数据
  watch(activeTab, (val) => {
    if (val === 'email') {
      formData.username = ''
      formData.password = ''
    } else if (val === 'username') {
      formData.email = ''
      formData.emailPassword = ''
    }
  })

  // 记住密码
  const remember = ref(false)

  // 提交加载状态
  const submitLoading = ref(false)

  // 密码显示/隐藏
  const showPassword = ref(false)

  // 邮箱验证
  const validateEmail = (value: string) => {
    if (!value) return true
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value)
  }

  // 密码验证
  const validatePassword = (value: string) => {
    if (!value) return false
    return value.trim().length >= 4
  }

  // 表单验证规则
  const rules = computed<FormRules>(() => ({
    username: [
      {
        required: activeTab.value === 'username',
        message: t('login.qsryhm'),
        trigger: 'blur',
      },
    ],
    email: [
      {
        required: activeTab.value === 'email',
        message: t('login.qsryxdz'),
        trigger: 'blur',
      },
      {
        validator: (_rule, value, callback) => {
          if (activeTab.value === 'email' && value && !validateEmail(value)) {
            callback(new Error(t('login.yxgsyw')))
          } else {
            callback()
          }
        },
        trigger: 'blur',
      },
    ],
    password: [
      {
        required: activeTab.value === 'username',
        message: t('login.qsrmm'),
        trigger: 'blur',
      },
      {
        validator: (rule, value, callback) => {
          if (activeTab.value === 'username' && value && !validatePassword(value)) {
            callback(new Error(t('login.mmcdbnxysw')))
          } else {
            callback()
          }
        },
        trigger: 'blur',
      },
    ],
    emailPassword: [
      {
        required: activeTab.value === 'email',
        message: t('login.qsrmm'),
        trigger: 'blur',
      },
      {
        validator: (_rule, value, callback) => {
          if (activeTab.value === 'email' && value && !validatePassword(value)) {
            callback(new Error(t('login.mmcdbnxysw')))
          } else {
            callback()
          }
        },
        trigger: 'blur',
      },
    ],
  }))

  // 按钮禁用状态
  const btnDisabled = computed(() => {
    if (activeTab.value === 'email') {
      return !formData.email.trim() || !formData.emailPassword.trim()
    } else if (activeTab.value === 'username') {
      return !formData.username.trim() || !formData.password.trim()
    }
    return true
  })

  // 提交登录
  const handleLogin = async () => {
    if (!formRef.value) return

    try {
      await formRef.value.validate()
      submitLoading.value = true

      // 根据当前tab组装登录数据
      const loginData = {
        username:
          activeTab.value === 'email'
            ? formData.email.trim()
            : formData.username.trim(),
        password:
          activeTab.value === 'email'
            ? formData.emailPassword.trim()
            : formData.password.trim(),
      }

      await userStore.login(loginData)

      ElMessage.success(t('login.dlcg'))

      // 处理重定向
      if (route.query.redirect) {
        router.push(route.query.redirect as string)
      } else {
        router.push('/')
      }
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      submitLoading.value = false
    }
  }

  // 跳转注册
  const toRegister = () => {
    router.push({ name: 'register', query: route.query })
  }

  // 忘记密码
  const toForgotPassword = () => {
    router.push({ name: 'forgot-password' })
  }

  return {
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
  }
}

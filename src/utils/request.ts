import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import { ElMessage } from 'element-plus'
import { AUTH_API } from '@/api/apiMap'
import { useUserStore } from '@/stores/user'

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.DEV ? '/dev-api' : '/prod-api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    clientId: 'app',
  },
})

/**
 * 获取 RESTful 基础路径：去掉最后的数字 ID
 */
export function getRestfulBase(url: string) {
  const [path] = url.split('?')
  return path.replace(/\/\d+\/?$/, '')
}

/**
 * 设置Token
 */
export function setToken(config: InternalAxiosRequestConfig, token: string) {
  if (token) {
    config.headers['Authorization'] = 'Bearer ' + token
  }
  return config
}

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const userStore = useUserStore()

    // 判断是否需要添加token
    const authApi: string[] = Object.values(AUTH_API || {}).map((item) => {
      return item.replace(/\/$/, '')
    })

    const isRestful = /\/\d+($|\/)/.test(config.url || '')
    const url = getRestfulBase(config.url || '')

    for (let i = 0; i < authApi.length; i++) {
      if (isRestful) {
        if (authApi[i] === url) {
          setToken(config, userStore.token)
          break
        }
      } else {
        if (config.url?.indexOf('?') !== -1) {
          const [path] = config.url!.split('?')
          if (authApi[i] === path) {
            setToken(config, userStore.token)
            break
          }
        } else {
          if (authApi[i] === config?.url) {
            setToken(config, userStore.token)
            break
          }
        }
      }
    }

    return config
  },
  (error) => {
    console.log(error)
    Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (res) => {
    const userStore = useUserStore()
    const code = res.data.code || 200
    const msg = res.data.msg || '请求成功'

    // 二进制数据直接返回
    if (
      res.request.responseType === 'blob' ||
      res.request.responseType === 'arraybuffer'
    ) {
      return res.data
    }

    // Token过期
    if (code === 401) {
      ElMessage.error('登录状态已过期，请重新登录')
      userStore.logOut()
      return Promise.reject('登录状态已过期')
    } else if (code !== 200) {
      ElMessage.error(msg)
      return Promise.reject('error')
    } else {
      return Promise.resolve(res.data)
    }
  },
  (error: AxiosError) => {
    console.log('err:', error)
    let { message } = error

    if (message === 'Network Error') {
      message = '网络连接异常'
    } else if (message.includes('timeout')) {
      message = '网络请求超时'
    } else if (message.includes('Request failed with status code')) {
      message = '服务' + message.substring(message.length - 3) + '异常'
    }

    if (message !== 'canceled') {
      ElMessage.error(message)
    }

    return Promise.reject(error)
  }
)

export default service

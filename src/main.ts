import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import './styles/index.css'
import 'element-plus/dist/index.css'
import 'vant/lib/index.css'
import App from './App.vue'
import i18n from './i18n'
import router from './router'
import { initThemeDetector } from './utils/themeDetector'

initThemeDetector()

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(pinia)
app.use(i18n)
app.use(router)
app.mount('#app')

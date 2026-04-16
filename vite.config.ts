import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver, VantResolver } from 'unplugin-vue-components/resolvers'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { resolve, join } from 'path'
import { writeFileSync, readFileSync, existsSync } from 'fs'
import tailwindConfig from './tailwind.config.js'

function getAppConfig() {
  const configPath = join(__dirname, './src/utils/config.ts')
  if (existsSync(configPath)) {
    try {
      const content = readFileSync(configPath, 'utf-8')
      const match = content.match(/platformType:\s*PlatformType\.(\w+)/)
      if (match) {
        return { platformType: match[1] }
      }
      const defaultMatch = content.match(/platformType:\s*['"](\w+)['"]/)
      if (defaultMatch) {
        return { platformType: defaultMatch[1] }
      }
    } catch (e) {
      console.error('读取config失败:', e)
    }
  }
  return { platformType: 'default' }
}

const appConfig = getAppConfig()

writeFileSync(
  join(__dirname, './src/theme/tailwind-theme.ts'),
  'export default ' + JSON.stringify({ colors: tailwindConfig.theme.extend.colors }, null, 2),
)

const routeContent = readFileSync(
  join(__dirname, `./src/router/route-${appConfig.platformType}.ts`),
  'utf-8',
)
writeFileSync(join(__dirname, `./src/router/route.ts`), routeContent)

export default defineConfig(({ command, mode }) => {
  const platform = process.env.plat
  const platformType = process.env.platformType || appConfig.platformType
  const outDirEnv = process.env.OUT_DIR

  const publicDir = platform
    ? resolve(__dirname, `./platform-static/${platform}/public`)
    : resolve(__dirname, './public')

  const platformParts = platform && platform.split('-')
  const outDir = outDirEnv || (platform
    ? `./dist/${platformParts[1]}-${platformParts.slice(2).join('-')}-PC`
    : './dist/dist-PC')

  return {
    define: {
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
    plugins: [
      vue(),
      vueJsx(),
      createSvgIconsPlugin({
        iconDirs: [resolve(process.cwd(), 'src/assets/svg')],
        symbolId: 'icon-[dir]-[name]',
        inject: 'body-last',
        customDomId: '__svg__icons__dom__',
      }),
      AutoImport({
        resolvers: [ElementPlusResolver()],
        imports: ['vue', 'vue-router'],
        dts: 'src/auto-imports.d.ts',
      }),
      Components({
        resolvers: [
          ElementPlusResolver(),
          VantResolver(),
        ],
        dts: 'src/components.d.ts',
      }),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
      },
    },
    publicDir,
    css: {
      devSourcemap: true,
    },
    build: {
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'static/js/[name].[hash].js',
          chunkFileNames: 'static/js/[name]-[hash].js',
          assetFileNames: 'static/assets/[name].[hash][extname]',
        },
      },
      outDir,
    },
    optimizeDeps: {
      exclude: ['@vant/use'],
    },
    server: {
      port: 5173,
      host: true,
      open: false,
      proxy: {
        '/dev-api': {
          target: 'http://192.168.0.4:8091',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/dev-api/, ''),
        },
      },
    },
  }
})
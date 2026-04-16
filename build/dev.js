import c_process from 'child_process'
import inquirer from 'inquirer'
import ora from 'ora'
import fs from 'fs'
import { resolve } from 'path'
import path from 'path'

import {
  getPlatformName,
  migrationAssets,
} from './utils/index.js'

let spinner = null

;(async () => {
  try {
    const result = await inquirer.prompt([
      {
        message: '请选择平台',
        type: 'checkbox',
        name: 'name',
        choices: await getPlatformName(),
      },
    ])

    const platArr = result.name

    for (const platform of platArr) {
      await dev(platform)
    }
  } catch (err) {
    spinner?.fail('启动出错')
    console.error(err)
  }
})()

async function dev(platformName) {
  spinner = ora(`准备启动 ${platformName} ...`).start()

  // 迁移 tailwind.config.js（可选）
  const tailwindPath = `./platform-static/${platformName}/tailwind.config.js`
  if (fs.existsSync(tailwindPath)) {
    migrationAssets(tailwindPath, '.')
    console.log('✅ Tailwind 配置已覆盖')
  }

  // 迁移 public 资源（可选）
  const publicPath = `./platform-static/${platformName}/public`
  if (fs.existsSync(publicPath)) {
    migrationAssets(publicPath, './public')
    console.log('✅ Public 资源已覆盖')
  }

  // 迁移 config.ts
  const configTsPath = `./platform-static/${platformName}/config.ts`
  migrationAssets(configTsPath, './src/utils')

  // 读取 config
  const configModule = await import(path.resolve('./src/utils/config.ts'))
  const config = configModule.default
  const platformType = config.platformType

  // 复制对应的 html
  migrationAssets(`./public/index-${platformType}.html`, '.')
  fs.renameSync(`./index-${platformType}.html`, './index.html')

  const envVars = {
    ...process.env,
    plat: platformName,
    platformType: platformType,
    VITE_CONFIG: JSON.stringify(config),
  }

  spinner.succeed(`${platformName} 启动成功`)

  return new Promise((resolve, reject) => {
    const ls = c_process.spawn('vite', [], {
      env: envVars,
      stdio: 'inherit',
      shell: true,
    })

    ls.on('error', (error) => {
      console.log('error:', error)
      reject(error)
    })

    ls.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`vite exited with code ${code}`))
      }
    })
  })
}
import c_process from 'child_process'
import inquirer from 'inquirer'
import ora from 'ora'
import fs from 'fs'
import { resolve } from 'path'
import path from 'path'

import {
  getPlatformName,
  migrationAssets,
  renameFile,
  zipDir,
} from './utils/index.js'

let spinner = null

const args = process.argv.slice(2)

;(async () => {
  try {
    let platArr = []

    if (args.length > 0) {
      platArr = args
    } else {
      const platforms = await getPlatformName()
      const result = await inquirer.prompt([
        {
          message: '请选择平台（可多选）',
          type: 'checkbox',
          name: 'name',
          choices: platforms,
          default: [platforms[0]],
        },
      ])
      platArr = result.name
    }

    if (platArr.length === 0) {
      console.log('❌ 未选择任何平台，取消打包')
      process.exit(0)
    }

    for (const platform of platArr) {
      await build(platform)
    }

    const distDir = resolve('dist')

    zipDir(distDir)
  } catch (err) {
    spinner?.fail('打包出错')
    console.error(err)
  }
})()

async function build(platformName) {
  spinner = ora(`准备打包 ${platformName} ...`).start()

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
  renameFile(`./index-${platformType}.html`, './index.html')

  const platformParts = platformName.split('-')
  let platformTypeName = '默认主题'
  switch (platformType) {
    case 'default':
      platformTypeName = '默认主题'
      break
    case 'dark':
      platformTypeName = '暗黑主题'
      break
  }

  const outDirNameObj = {
    platformType: platformTypeName,
    platformNumber: platformParts[1],
    platformName: platformParts.slice(2).join('-'),
    version: config.version !== '1' ? `V${config.version}` : '',
  }

  let outDirStr = './dist/'
  for (const key in outDirNameObj) {
    if (outDirNameObj[key]) {
      outDirStr += outDirNameObj[key] + '-'
    }
  }
  outDirStr += 'PC'

  const envVars = {
    ...process.env,
    plat: platformName,
    platformType: platformType,
    VITE_CONFIG: JSON.stringify(config),
    OUT_DIR: outDirStr,
  }

  spinner.text = `正在打包 ${platformName} ...`

  return new Promise((resolve, reject) => {
    const ls = c_process.exec(
      'vue-tsc --noEmit && vite build',
      { env: envVars },
      (error) => {
        if (error) {
          console.log('error:', error)
          spinner?.fail(`${platformName} 打包失败`)
          reject(error)
          return
        }

        spinner?.succeed(`${platformName} 打包完成 → ${outDirStr}`)
        resolve(platformName)
      },
    )

    ls.stderr?.on('data', (data) => {
      console.log('stderr:', data.toString())
    })

    ls.stdout?.on('data', (data) => {
      console.log('stdout:', data.toString())
    })
  })
}
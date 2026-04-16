import fs from 'fs'
import { extname, basename, join } from 'path'
import compressing from 'compressing'

function deleteAllFile(path, delEmptyDir = false) {
  let files = []
  if (fs.existsSync(path)) {
    files = fs.readdirSync(path)
    files.forEach(function (file, index) {
      let curPath = path + '/' + file
      if (fs.statSync(curPath).isDirectory()) {
        deleteAllFile(curPath)
      } else {
        fs.unlinkSync(curPath)
      }
    })
    delEmptyDir ? fs.rmdirSync(path) : null
  }
}

function copyFile(src, dist) {
  fs.createReadStream(src).pipe(fs.createWriteStream(dist))
}

function renameFile(oldPath, newPath) {
  fs.renameSync(oldPath, newPath, (err) => {
    if (err) {
      console.log(err)
    }
  })
}

const excludeFiles = ['tsconfig.json', '.DS_Store']

function getPlatformName() {
  return new Promise((resolve, reject) => {
    const platformNames = fs
      .readdirSync('./platform-static')
      .filter((item) => excludeFiles.includes(item) === false)
    resolve(platformNames)
  })
}

const migrationFile = (filePath, targetDirectory) => {
  const fileName = basename(filePath)
  console.log('写入文件:', filePath, '->', `${targetDirectory}/${fileName}`)
  let data = fs.readFileSync(filePath)
  fs.writeFileSync(`${targetDirectory}/${fileName}`, data)
}

const migrationAssets = (curDirectory, targetDirectory, isHash = false) => {
  if (!fs.existsSync(curDirectory)) {
    return
  }
  const isFile = extname(curDirectory).length > 0

  if (isFile) {
    migrationFile(curDirectory, targetDirectory)
  } else {
    const dirName = basename(curDirectory)
    if (!isHash && !fs.existsSync(`${targetDirectory}/${dirName}`)) {
      fs.mkdirSync(`${targetDirectory}/${dirName}`, { recursive: true })
    }
    const readdirRes = fs.readdirSync(curDirectory)
    readdirRes
      .filter((item) => item !== '.DS_Store')
      .forEach((fileName) => {
        migrationAssets(
          `${curDirectory}/${fileName}`,
          `${targetDirectory}${!isHash ? '/' + dirName : ''}`,
        )
      })
  }
}

const zipDir = (src) => {
  const files = fs
    .readdirSync(src)
    .filter((item) => excludeFiles.includes(item) === false)

  files.forEach((file) => {
    let fileDir = join(src, file)
    if (fs.statSync(fileDir).isDirectory()) {
      compressing.zip
        .compressDir(fileDir, src + '/' + file + '.zip', {
          ignoreBase: true,
        })
        .then(() => {
          fs.rmSync(fileDir, { recursive: true, force: true })
        })
    }
  })
}

export { deleteAllFile, copyFile, renameFile, getPlatformName, migrationAssets, zipDir }
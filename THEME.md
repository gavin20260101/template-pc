# 主题颜色使用说明

## 概述

项目已配置主题颜色系统，所有颜色定义在 `src/theme/colors.ts` 中，并通过 CSS 变量的方式应用到整个项目。

## 颜色配置

### 文件结构
- `src/theme/colors.ts` - 颜色定义
- `src/theme/index.ts` - 主题配置和应用逻辑
- `src/App.vue` - 主题初始化

### 可用颜色

#### 基础色（全局通用）
- `--theme-body-background`: 页面背景色
- `--theme-body-shadow`: 阴影颜色
- `--theme-btn-disable`: 禁用按钮颜色
- `--theme-error`: 错误颜色
- `--theme-success`: 成功颜色
- `--theme-mask-color`: 遮罩颜色
- `--theme-text-primary`: 主要文本颜色
- `--theme-text-light`: 浅色文本
- `--theme-border-color`: 边框颜色
- `--theme-placeholder-primary`: 占位符颜色

#### 主题色（default 主题）
- `--theme-primary`: 主色调
- `--theme-btn-primary`: 主按钮颜色
- `--theme-btn-primary-active`: 主按钮激活态
- `--theme-btn-danger`: 危险按钮颜色
- `--theme-background-primary`: 主背景色
- `--theme-background-light`: 浅色背景
- `--theme-background-dark`: 深色背景
- `--theme-warning`: 警告颜色

## 使用方式

### 1. 在 CSS 中使用

```vue
<style scoped>
.my-button {
  background-color: var(--theme-btn-primary);
  color: var(--theme-text-primary);
  border: 1px solid var(--theme-border-color);
}

.my-card {
  background: var(--theme-background-primary);
  box-shadow: 0 2px 8px var(--theme-body-shadow);
}
</style>
```

### 2. 在 style 属性中使用

```vue
<template>
  <div :style="{
    backgroundColor: 'var(--theme-primary)',
    color: 'var(--theme-text-primary)'
  }">
    内容
  </div>
</template>
```

### 3. Element Plus 组件自动应用

Element Plus 的主题色已自动映射：
- `--el-color-primary` → `--theme-primary`
- `--el-color-success` → `--theme-success`
- `--el-color-error` → `--theme-error`
- `--el-color-danger` → `--theme-btn-danger`

所以 Element Plus 组件会自动使用主题颜色：

```vue
<el-button type="primary">按钮</el-button>
<!-- 自动使用 --theme-primary 颜色 -->
```

### 4. 在 JavaScript 中获取颜色

```typescript
import { getThemeColors } from '@/theme'

const colors = getThemeColors('default')
console.log(colors.primary) // #409EFF
```

## 切换主题

```typescript
import { applyTheme } from '@/theme'

// 切换到默认主题
applyTheme('default')

// 保存主题选择
localStorage.setItem('theme', 'default')
```

## 测试页面

访问 `/theme-test` 路由可以查看所有主题颜色的效果展示。

## 添加新主题

在 `src/theme/colors.ts` 中添加新主题：

```typescript
export default {
  base: { /* ... */ },
  default: { /* ... */ },
  dark: {  // 新增暗色主题
    primary: '#1890ff',
    btnPrimary: '#1890ff',
    // ... 其他颜色
  }
}
```

然后使用 `applyTheme('dark')` 切换到新主题。

<template>
  <div class="theme-test">
    <h2>主题颜色测试</h2>

    <div class="color-grid">
      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-primary)' }"></div>
        <span>Primary</span>
      </div>

      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-btn-primary)' }"></div>
        <span>Button Primary</span>
      </div>

      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-success)' }"></div>
        <span>Success</span>
      </div>

      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-error)' }"></div>
        <span>Error</span>
      </div>

      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-btn-danger)' }"></div>
        <span>Danger</span>
      </div>

      <div class="color-item">
        <div class="color-box" :style="{ backgroundColor: 'var(--theme-body-background)' }"></div>
        <span>Body Background</span>
      </div>
    </div>

    <h3>Element Plus 组件测试</h3>
    <div class="component-test">
      <el-button type="primary">Primary Button</el-button>
      <el-button type="success">Success Button</el-button>
      <el-button type="danger">Danger Button</el-button>
      <el-button type="warning">Warning Button</el-button>
    </div>

    <h3>CSS 变量直接使用</h3>
    <div class="custom-elements">
      <div class="custom-box primary-bg">使用 Primary 背景色</div>
      <div class="custom-box success-bg">使用 Success 背景色</div>
      <div class="custom-box error-bg">使用 Error 背景色</div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.theme-test {
  padding: 20px;
}

h2, h3 {
  margin: 20px 0;
  color: var(--theme-text-primary);
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 20px;
  margin: 20px 0;
}

.color-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.color-box {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  border: 1px solid var(--theme-border-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.color-item span {
  font-size: 14px;
  color: var(--theme-text-primary);
}

.component-test {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 20px 0;
}

.custom-elements {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 20px 0;
}

.custom-box {
  padding: 15px 30px;
  border-radius: 4px;
  color: white;
  font-weight: 500;
}

.primary-bg {
  background-color: var(--theme-btn-primary);
}

.success-bg {
  background-color: var(--theme-success);
}

.error-bg {
  background-color: var(--theme-error);
}
</style>

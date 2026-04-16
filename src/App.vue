<script setup lang="ts">
import { onMounted } from 'vue'
import { applyTheme, type ThemeName } from '@/theme'

onMounted(() => {
  const savedTheme = (localStorage.getItem('theme') || 'default') as ThemeName
  applyTheme(savedTheme)
})
</script>

<template>
  <router-view />
</template>

<style scoped>
</style>

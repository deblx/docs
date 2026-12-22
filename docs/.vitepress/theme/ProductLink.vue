<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { plugins } from '../plugins'

const { page } = useData()
const plugin = computed(() => {
  const match = /^([^/]+)\//.exec(page.value.relativePath)
  return match && plugins[match[1]]
})
</script>

<template>
  <p v-if="plugin" class="product-link">
    Product page: <a :href="plugin.url">{{ plugin.name }} – Unreal Engine Plugin</a>
    <span class="product-link-sep" aria-hidden="true">·</span>
    <a class="product-link-fab" :href="plugin.fab" target="_blank" rel="noopener noreferrer">Get it on Fab<span class="visually-hidden"> (opens in new tab)</span> ↗</a>
  </p>
</template>

<style scoped>
.product-link {
  margin: 0 0 1.5rem;
  padding: 0.75rem 1rem;
  background: var(--vp-c-bg-soft);
  border-left: 3px solid var(--vp-c-brand-1);
  border-radius: 4px;
}
.product-link a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.product-link-fab {
  white-space: nowrap;
}
.product-link-sep {
  margin: 0 0.5rem;
  color: var(--vp-c-text-3);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>

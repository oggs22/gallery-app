<template>
  <header class="header" :class="{ 'with-radius': hasRadius }">
    <div class="header-content">
      <div class="header-left">
        <button @click="toggleSidebar" class="sidebar-toggle-btn"
          :title="sidebarStore.isExpanded ? 'Hide sidebar' : 'Show sidebar'">
          <img v-if="sidebarStore.isExpanded" src="@/presentation/assets/arrow-left.svg" alt="Collapse Sidebar Icon"
            class="toggle-icon" />
          <img v-else src="@/presentation/assets/arrow-right.svg" alt="Expand Sidebar Icon" class="toggle-icon" />
          <span class="sr-only">{{ sidebarStore.isExpanded ? 'Hide sidebar' : 'Show sidebar' }}</span>
        </button>

        <div class="page-title-section">
          <h1 class="page-title">{{ currentPageTitle }}</h1>
        </div>
      </div>

      <div class="header-right">
        <router-link v-if="$route.name === 'gallery'" to="/upload" class="action-btn primary">
          <img src="@/presentation/assets/plus-white.svg" alt="Plus Icon" class="btn-icon" />
          <span>Nuovo</span>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSidebarStore } from '@/presentation/stores/sidebar'

const props = defineProps({
  hasRadius: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()
const sidebarStore = useSidebarStore()

const pageTitles: Record<string, string> = {
  'gallery': 'Galleria',
  'upload': 'Carica Foto',
  'detail': 'Dettagli Foto'
}

const currentPageTitle = computed(() => {
  return pageTitles[route.name as string] || 'Gallery'
})

const toggleSidebar = () => {
  sidebarStore.toggle()
}
</script>

<style lang="postcss" scoped>
.header {
  @apply h-16 w-full;
  @apply bg-white border-b border-gray-200;
  @apply sticky top-16 z-30;
  @apply transition-all duration-300 ease-in-out;
}

.header.with-radius {
  border-top-left-radius: 32px;
}

.header-content {
  @apply h-full px-6;
  @apply flex items-center justify-between;
}

.header-left {
  @apply flex items-center space-x-4;
}

.sidebar-toggle-btn {
  @apply p-2 rounded-lg text-gray-600 hover:bg-gray-100;
  @apply transition-colors duration-200;
  @apply focus:outline-none focus:ring-2 focus:ring-gray-300;
}

.toggle-icon {
  @apply w-5 h-5;
}

.page-title {
  @apply text-xl font-bold text-gray-800;
}

.action-btn {
  @apply inline-flex items-center px-4 py-2.5 rounded-lg font-medium;
  @apply transition-colors duration-200;
  @apply focus:outline-none focus:ring-2;
}

.action-btn.primary {
  @apply w-[87px] h-[32px] gap-2;
  @apply px-3 py-0;

  @apply bg-primary-button text-white rounded-btn shadow-btn;
  @apply text-xs font-medium;

  @apply hover:bg-primary-button-hover transition-colors duration-200;
}

.btn-icon {
  @apply w-4 h-4 shrink-0;
}
</style>

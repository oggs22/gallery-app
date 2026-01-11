<template>
  <div class="app-layout">
    <Topbar />

    <div class="main-content">
      <Navbar />

      <div class="content-area">
        <aside v-if="sidebarStore.isExpanded" class="sidebar-container with-radius">
          <Sidebar />
        </aside>

        <div class="main-view" :class="{ 'with-sidebar': sidebarStore.isExpanded }">
          <div class="content-panel">
            <Header :hasRadius="!sidebarStore.isExpanded" />

            <main class="page-content">
              <router-view />
            </main>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Topbar from '@/presentation/components/layout/Topbar.vue'
import Navbar from '@/presentation/components/layout/Navbar.vue'
import Header from '@/presentation/components/layout/Header.vue'
import Sidebar from '@/presentation/components/layout/Sidebar.vue'
import { useSidebarStore } from '@/presentation/stores/sidebar'

const sidebarStore = useSidebarStore()
</script>

<style scoped lang="postcss">
.app-layout {
  @apply min-h-screen bg-gray-50;
  @apply overflow-x-hidden;
  --navbar-width: 84px;
}

@media (max-width: 640px) {
  .app-layout {
    --navbar-width: 64px;
  }
}

.main-content {
  @apply flex pt-16;
  @apply min-h-screen;
}

.content-area {
  @apply flex flex-1;
}

.sidebar-container {
  @apply fixed top-16 bottom-0 z-20;
  left: var(--navbar-width);
  @apply w-64;
  @apply bg-white border-r border-gray-200 shadow-lg;
  @apply transition-all duration-300 ease-in-out;
  @apply overflow-hidden;
}

.sidebar-container.with-radius {
  border-top-left-radius: 32px;
}

.main-view {
  @apply flex-1 relative;
  background-color: #03354C;
}

.content-panel {
  @apply bg-white rounded-tl-[32px];
  @apply min-h-[calc(100vh-4rem)];
  @apply transition-all duration-300 ease-in-out;
  margin-left: var(--navbar-width);
  width: calc(100% - var(--navbar-width));
}

.main-view.with-sidebar .content-panel {
  margin-left: calc(var(--navbar-width) + 16rem);
  width: calc(100% - var(--navbar-width) - 16rem);
}

.page-content {
  @apply p-6;
}
</style>

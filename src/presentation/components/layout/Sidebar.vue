<template>
  <div class="sidebar">
    <nav class="sidebar-nav">
      <div class="sidebar-header"></div>
      <div class="divider"></div>
      <div class="nav-section">
        <h4 class="section-title">Galleria</h4>
        <ul class="nav-list">
          <li>
            <router-link to="/gallery" class="nav-link"
              :class="{ 'active': $route.name === 'gallery' || $route.name === 'detail' }">
              <span class="nav-text">Galleria</span>
            </router-link>
          </li>
          <li>
            <router-link to="/upload" class="nav-link" :class="{ 'active': $route.name === 'upload' }">
              <span class="nav-text">Carica</span>
            </router-link>
          </li>
        </ul>
      </div>

      <div class="divider"></div>

      <div class="nav-section">
        <h4 class="section-title">Voce</h4>
        <ul class="nav-list">
          <li>
            <a href="#" class="nav-link">
              <span class="nav-text">Voce di menu</span>
            </a>
          </li>
          <li class="relative">
            <a href="#" class="nav-link flex justify-between items-center w-full">
              <span class="nav-text">Voce di menu</span>
              <span class="badge-new">
                <span class="w-2 h-2"></span> Novità
              </span>
            </a>
          </li>
        </ul>
      </div>

      <div class="divider"></div>

      <div class="nav-section">
        <h4 class="section-title">Voce</h4>
        <ul class="nav-list">
          <li>
            <a href="#" class="nav-link">
              <span class="nav-text">Voce di menu</span>
            </a>
          </li>
          <li class="relative">
            <a href="#" class="nav-link flex justify-between items-center w-full">
              <span class="nav-text">Voce di menu</span>
            </a>
          </li>
          <li class="relative">
            <a href="#" class="nav-link flex justify-between items-center w-full">
              <span class="nav-text">Voce di menu</span>
            </a>
          </li>
          <li class="relative">
            <a href="#" class="nav-link flex justify-between items-center w-full">
              <span class="nav-text">Voce di menu</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="postcss" scoped>
.sidebar {
  @apply h-full w-64 bg-[#001e33] flex flex-col;
}

.sidebar-header {
  @apply w-full h-[24px] flex flex-col items-center justify-center;
}

.sidebar-nav {
  @apply flex-1 overflow-y-auto pt-6 bg-white rounded-tl-[35px];
}

.nav-section {
  @apply mb-4;
}

.section-title {
  @apply px-8 mb-2 text-[11px] font-bold text-slate-400 uppercase tracking-widest;
}

.nav-list {
  @apply pl-4 space-y-1;
}

.nav-link {
  @apply flex items-center px-4 py-2.5 text-slate-700 rounded-l-[4px];
  @apply hover:bg-slate-50 transition-all duration-200 text-sm font-semibold;
}

.nav-link.active {
  @apply text-white shadow-md;
  background: linear-gradient(270deg, #00B135 0%, #005D14 100%);
}

.badge-new {
  @apply flex items-center px-2 py-0.5 bg-[#FF7E22] text-white text-[10px] font-bold rounded-md shadow-sm;
  box-shadow: 0 2px 8px rgba(255, 122, 69, 0.3);
}

.divider {
  @apply h-px bg-[#CFDCE5] mx-1 my-4;
}

.nav-text {
  @apply leading-none;
}
</style>
<template>
  <nav class="navbar navbar-gradient">

    <div class="navbar-items">

      <div class="navbar-item">
        <navbar-icon icon-name="dashboard" />
      </div>

      <div class="navbar-item active">
        <navbar-icon icon-name="users" :is-active="true" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="legal" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="target" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="content" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="shop" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="inbox" />
      </div>

      <div class="navbar-item">
        <navbar-icon icon-name="resource" />
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import NavbarIcon from './NavbarIcon.vue';
</script>

<style lang="postcss" scoped>
.navbar {
  @apply fixed left-0 top-16 bottom-0 z-40;
  width: var(--navbar-width);
  background: linear-gradient(180deg, #03354C 0%, #00639E 100%);
  @apply text-white;
  @apply flex flex-col items-center;
  font-family: 'Roboto', sans-serif;
}

.navbar-items {
  @apply flex-1 flex flex-col items-center py-4;
  @apply w-full;
}

.navbar-item {
  @apply w-16 h-16 flex items-center justify-center my-1;
  @apply hover:bg-white/10;
  @apply rounded-lg transition-all duration-200;
}

.navbar-item.active {
  @apply bg-white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
</style>

<template>
  <div class="navbar-logo bg-navbar-inactive">
    <img :src="iconSrc" :alt="`${props.iconName} Icon`" class="w-8 h-6" />
    <span :style="{
      color: props.isActive ? '#1A2933' : '#CFDCE5',
      fontWeight: props.isActive ? '700' : '400'
    }">
      Menu
    </span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  iconName: string,
  isActive?: boolean | false
}>()

const iconSrc = new URL(`../../assets/${props.iconName}.svg`, import.meta.url).href
</script>

<style lang="postcss" scoped >
.navbar-logo {
  @apply w-full h-16 flex flex-col items-center justify-center gap-1;
  font-size: 10px;
}
</style>

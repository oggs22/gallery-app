<template>
  <div class="gallery-container p-6">
    <div v-if="photos.length === 0" class="empty-state">
      <img src="@/presentation/assets/upload-icon.svg" class="w-16 h-16 opacity-10 mb-4" />
      <h3 class="text-lg font-bold text-slate-400">Nessuna foto trovata</h3>
      <router-link to="/upload" class="mt-4 text-blue-600 font-bold text-sm hover:underline">
        Carica la tua prima immagine
      </router-link>
    </div>

    <div v-else class="gallery-grid">
      <div 
        v-for="photo in photos" 
        :key="photo.id" 
        class="photo-card group" 
        @click="viewPhoto(photo.id)"
      >
        <div class="image-wrapper">
          <img :src="photo.url" :alt="photo.name" class="photo-image" />
        </div>
        
        <div class="photo-info">
          <h4 class="photo-title">{{ photo.name }}</h4>
          <p v-if="photo.uploadedAt" class="photo-date">
            {{ formatDate(photo.uploadedAt as unknown as string) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGalleryStore } from '@/presentation/stores/gallery'
import { formatDate } from '../utils/formatters'

const router = useRouter()

const store = useGalleryStore()
const photos = computed(() => store.photos)

const viewPhoto = (id: number | string) => {
  router.push(`/photo/${id}`)
}
</script>

<style scoped lang="postcss">
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  @apply gap-8;
}

.photo-card {
  @apply flex flex-col cursor-pointer;
}

.image-wrapper {
  @apply aspect-square overflow-hidden rounded-[32px] bg-slate-100 mb-3;
  @apply transition-all duration-300 ring-0 ring-blue-500/0;
}

.photo-card:hover .image-wrapper {
  @apply shadow-xl -translate-y-1 ring-[6px] ring-blue-500/10;
}

.photo-image {
  @apply w-full h-full object-cover transition-transform duration-700 group-hover:scale-105;
}

.photo-info {
  @apply px-2;
}

.photo-title {
  @apply text-sm font-bold text-slate-800 truncate leading-tight;
  @apply group-hover:text-blue-600 transition-colors;
}

.photo-date {
  @apply text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1;
}

.empty-state {
  @apply flex flex-col items-center justify-center min-h-[400px] text-center;
}
</style>

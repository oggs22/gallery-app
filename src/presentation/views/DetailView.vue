<template>
  <div v-if="photo" class="max-w-[1600px] mx-auto p-6 space-y-8">
    
    <div class="bg-white rounded-[35px] shadow-sm border border-slate-100 overflow-hidden flex flex-col lg:flex-row">
      <div class="lg:w-2/3 bg-slate-50 p-6 flex items-center justify-center min-h-[450px]">
        <div class="relative group">
          <img :src="photo.url" class="max-h-[70vh] w-auto rounded-2xl shadow-2xl object-contain" />
          <div class="absolute bottom-4 left-4 flex gap-2">
            <span class="badge-overlay">{{ photo.extension }}</span>
          </div>
        </div>
      </div>

      <div class="lg:w-1/3 p-10 flex flex-col justify-center">
        <span class="text-blue-600 text-[24px] font-black uppercase mb-6">
          Riepilogo
        </span>
        
        <div class="space-y-6">
          <div v-for="item in photo.fileInfo" :key="item?.label" class="border-b border-slate-50 pb-4">
            <p class="text-[12px] font-bold text-slate-400 uppercase tracking-tighter">{{ item?.label }}</p>
            <p class="text-slate-700 font-bold text-lg">{{ item?.value }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div 
        v-for="section in photo.sections" 
        :key="section.title"
        class="card-analysis bg-white"
      >
        <p class="card-label text-slate-500">
          {{ section.title }}
        </p>

        <div class="space-y-4">
          <div v-for="item in section.items" :key="item?.label">
            <p class="item-label text-slate-400">
              {{ item?.label }}
            </p>
            <p class="item-value text-slate-800">
              {{ item?.value }}
            </p>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useGalleryStore } from '@/presentation/stores/gallery'
import { usePhotoDetailAdapter } from '@/presentation/modules/photo-detail/adapter/usePhotoDetailAdapter'

const route = useRoute()
const store = useGalleryStore()

const photoRaw = computed(() => store.getPhotoById(String(route.params.id)))

const photo = computed(() => usePhotoDetailAdapter(photoRaw.value))
</script>

<style scoped lang="postcss">
.card-analysis {
  @apply p-6 rounded-[30px] shadow-sm border border-slate-100 transition-all;
}
.card-label {
  @apply font-bold text-[11px] uppercase tracking-widest mb-6 block;
}
.item-label {
  @apply text-[10px] font-bold uppercase mb-0.5;
}
.item-value {
  @apply text-lg font-black leading-tight;
}
.badge-overlay {
  @apply px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold rounded-lg border border-white/20 uppercase;
}
</style>
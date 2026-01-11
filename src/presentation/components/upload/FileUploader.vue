<template>
  <div class="max-w-2xl mx-auto p-4">
    <div class="drop-zone group" :class="{ 'is-dragging': isDragging }" @dragenter.prevent="isDragging = true"
      @dragover.prevent="isDragging = true" @dragleave.prevent="isDragging = false" @drop.prevent="handleDrop"
      @click="triggerFileInput">
      <input 
        ref="fileInput" 
        type="file" 
        multiple 
        accept=".jpg,.jpeg,.png,.webp,.tiff,.avif,.gif,.heic" 
        class="hidden" 
        @change="handleFileSelect" 
      />

      <div class="flex flex-col items-center">
        <img src="@/presentation/assets/upload-icon.svg" alt="Upload Icon"
          class="w-12 h-12 mb-3 text-gray-400 group-hover:text-primary-button transition-colors" />
        <p class="text-gray-700 font-medium">Trascina e rilascia le immagini qui</p>
        <p class="text-sm text-gray-400">o <span class="text-primary-button font-semibold">clicca per
            visualizzare</span></p>
      </div>
    </div>

    <div v-if="files.length > 0" class="mt-8">
      <h3 class="text-sm font-bold text-gray-700 mb-4">
        Foto selezionate ({{ files.length }})
      </h3>
      <ul class="space-y-2">
        <li v-for="(file, index) in files" :key="index" class="file-item">
          <div class="flex items-center min-w-0">
            <img :src="getPreviewUrl(file)" class="h-10 w-10 rounded object-cover border border-gray-100" />
            <div class="ml-3 truncate">
              <p class="text-sm font-medium text-gray-900 truncate">
                {{ file.name }}
              </p>
              <p class="text-[10px] text-gray-400 uppercase tracking-tighter">
                {{ formatFileSize(file.size) }}
              </p>
            </div>
          </div>
          <button @click="$emit('remove-file', index)" class="remove-btn">
            <img src="@/presentation/assets/x-icon.svg" alt="Rimuovi" />
          </button>
        </li>
      </ul>

      <div class="mt-8">
        <button @click="$emit('upload')" class="btn-primary-main">
          Carica
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { formatFileSize } from '@/presentation/utils/fileUtils'
import { getPreviewUrl } from '@/presentation/utils/fileUtils'

const props = defineProps<{
  files: File[]
}>()

const emit = defineEmits(['files-selected', 'remove-file', 'upload'])
const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)

const triggerFileInput = () => fileInput.value?.click()
const handleFileSelect = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files) {
    emit('files-selected', Array.from(target.files))
  }
}
const handleDrop = (e: DragEvent) => {
  isDragging.value = false
  if (e.dataTransfer?.files) {
    emit('files-selected', Array.from(e.dataTransfer.files))
  }
}

</script>

<style lang="postcss" scoped>
.drop-zone {
  @apply border-2 border-dashed border-gray-200 rounded-xl p-10 text-center cursor-pointer transition-all hover:border-primary-button hover:bg-blue-50/50;
}

.drop-zone.is-dragging {
  @apply border-primary-button bg-blue-50 scale-[1.01];
}

.file-item {
  @apply flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-transparent hover:border-gray-200 transition-all;
}

.remove-btn {
  @apply p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors;
}

.btn-primary-main {
  @apply w-full h-10 flex items-center justify-center bg-primary-button text-white text-sm font-bold rounded-btn shadow-btn transition-all;
  @apply hover:bg-primary-button-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed;
}
</style>
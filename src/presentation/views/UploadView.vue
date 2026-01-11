<template>
  <div class="max-w-3xl mx-auto">
    <FileUploader
      :files="selectedFiles"
      @files-selected="handleFilesSelected"
      @remove-file="removeFile"
      @upload="handleUpload"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGalleryStore } from '@/presentation/stores/gallery'
import FileUploader from '@/presentation/components/upload/FileUploader.vue'

const router = useRouter()
const store = useGalleryStore()
const selectedFiles = ref<File[]>([])

const handleFilesSelected = (files: File[]) => {
  selectedFiles.value = [...selectedFiles.value, ...files]
}

const removeFile = (index: number) => {
  selectedFiles.value.splice(index, 1)
}

const handleUpload = async () => {
  if (selectedFiles.value.length === 0) return
  try {
    await store.uploadMultiple(selectedFiles.value)
    selectedFiles.value = []
    router.push('/gallery')
  } catch (error) {
    console.error('Errore durante il caricamento delle immagini:', error)
  }
}
</script>

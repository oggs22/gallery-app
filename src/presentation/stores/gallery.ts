import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { PhotoRepository } from "@/data/repositories/PhotoRepository";
import { ExifService } from "@/core/services/ExifService";
import { PhotoEntity } from "@/data/models/Photo";

export const useGalleryStore = defineStore("gallery", () => {
  const photos = ref<PhotoEntity[]>([]);
  const error = ref<string | null>(null);

  const repository = new PhotoRepository();
  const exifService = new ExifService();

  const totalPhotos = computed(() => photos.value.length);
  const totalSize = computed(() => {
    return photos.value.reduce((sum, photo) => sum + photo.size, 0);
  });
  const formattedTotalSize = computed(() => {
    if (totalSize.value < 1024 * 1024) {
      return `${(totalSize.value / 1024).toFixed(1)} KB`;
    }
    return `${(totalSize.value / (1024 * 1024)).toFixed(1)} MB`;
  });

  const uploadPhoto = async (file: File): Promise<string> => {
    try {
      const exifData = await exifService.extractFromFile(file);

      const photo = PhotoEntity.create(file, exifData ?? undefined);

      await repository.save(photo);

      photos.value.unshift(photo);

      return photo.id;
    } catch (err) {
      error.value = "Failed to upload photo";
      throw err;
    }
  };

  const uploadMultiple = async (files: File[]): Promise<string[]> => {
    const ids: string[] = [];

    for (const file of files) {
      try {
        const id = await uploadPhoto(file);
        ids.push(id);
      } catch (err) {
        console.error(`Failed to upload ${file.name}:`, err);
      }
    }

    return ids;
  };

  const getPhotoById = (id: string): PhotoEntity | null => {
    return photos.value.find((photo) => photo.id === id) || null;
  };

  const deletePhoto = async (id: string): Promise<void> => {
    try {
      await repository.delete(id);
      photos.value = photos.value.filter((photo) => photo.id !== id);
    } catch (err) {
      error.value = "Failed to delete photo";
      throw err;
    }
  };

  const clearAll = async (): Promise<void> => {
    try {
      await repository.clear();
      photos.value = [];
    } catch (err) {
      error.value = "Failed to clear photos";
      throw err;
    }
  };

  return {
    photos,
    error,
    totalPhotos,
    totalSize,
    formattedTotalSize,
    uploadPhoto,
    uploadMultiple,
    getPhotoById,
    deletePhoto,
    clearAll,
  };
});

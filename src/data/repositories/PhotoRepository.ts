import type { Photo } from "@/core/domain/entities/Photo";

export interface IPhotoRepository {
  save(photo: Photo): Promise<Photo>;
  findAll(): Promise<Photo[]>;
  findById(id: string): Promise<Photo | null>;
  delete(id: string): Promise<void>;
  clear(): Promise<void>;
}

export class PhotoRepository implements IPhotoRepository {
  private photos: Photo[] = [];

  async save(photo: Photo): Promise<Photo> {
    this.photos.push(photo);
    return photo;
  }

  async findAll(): Promise<Photo[]> {
    return [...this.photos];
  }

  async findById(id: string): Promise<Photo | null> {
    return this.photos.find((photo) => photo.id === id) || null;
  }

  async delete(id: string): Promise<void> {
    const photo = this.photos.find((p) => p.id === id);
    this.photos = this.photos.filter((p) => p.id !== id);
  }

  async clear(): Promise<void> {
    this.photos = [];
  }
}

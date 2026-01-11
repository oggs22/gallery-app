import { ExifData } from "@/core/domain/entities/ExifData";
import { Photo } from "@/core/domain/entities/Photo";

export class PhotoEntity implements Photo {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly size: number,
    public readonly type: string,
    public readonly url: string,
    public readonly uploadedAt: Date = new Date(),
    public readonly exifData?: ExifData
  ) {}

  static create(file: File, exifData?: ExifData): PhotoEntity {
    return new PhotoEntity(
      crypto.randomUUID(),
      file.name,
      file.size,
      file.type,
      URL.createObjectURL(file),
      new Date(),
      exifData
    );
  }

  get extension(): string {
    return this.name.split(".").pop()?.toLowerCase() || "";
  }

  get formattedSize(): string {
    if (this.size < 1024) return `${this.size} B`;
    if (this.size < 1024 * 1024) return `${(this.size / 1024).toFixed(1)} KB`;
    return `${(this.size / (1024 * 1024)).toFixed(1)} MB`;
  }

  get dimensions(): string {
    return this.exifData?.dimensions || "Unknown";
  }
}

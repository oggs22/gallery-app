import { ExifData } from "./ExifData";

export interface Photo {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: Date;
  exifData?: ExifData;
}
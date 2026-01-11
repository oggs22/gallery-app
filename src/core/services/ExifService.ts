import * as ExifReader from "exifreader";
import type { ExifData } from "@/core/domain/entities/ExifData";

export class ExifService {
  async extractFromFile(file: File): Promise<ExifData | null> {
    try {
      const tags = await ExifReader.load(file);

      return {
        make: tags.Make?.description,
        model: tags.Model?.description,
        software: tags.Software?.description,

        width: tags["Image Width"]?.value,
        height: tags["Image Height"]?.value,
        dimensions:
          tags["Image Width"] && tags["Image Height"]
            ? `${tags["Image Width"].value} × ${tags["Image Height"].value}`
            : undefined,

        dateTime:
          tags.DateTimeOriginal?.description || tags.DateTime?.description,

        exposureTime: tags.ExposureTime?.description,
        fNumber: tags.FNumber?.description,
        isoSpeed: tags.ISOSpeedRatings?.value,

        focalLength: tags.FocalLength?.description,
        lensModel: tags.LensModel?.description,

        gps: this.extractGPS(tags),

        whiteBalance: tags.WhiteBalance?.description
          ? tags.WhiteBalance.description
          : tags.WhiteBalance?.value === 0
          ? "Auto"
          : tags.WhiteBalance?.value === 1
          ? "Manual"
          : undefined,
        flash: tags.Flash?.description,

        exposureBias: tags.ExposureBiasValue?.description,
        meteringMode: tags.MeteringMode?.description,
        lightSource: tags.LightSource?.description,

        focalLength35mm: tags.FocalLengthIn35mmFilm?.description,
        colorSpace: tags.ColorSpace?.description,
        exposureProgram: tags.ExposureProgram?.description,
      };
    } catch (error) {
      console.error("Error reading EXIF:", error);
      return null;
    }
  }

  private extractGPS(tags: any) {
    if (tags.GPSLatitude && tags.GPSLongitude) {
      const lat = Number(tags.GPSLatitude.description).toFixed(5);
      const lon = Number(tags.GPSLongitude.description).toFixed(5);
      const latRef = tags.GPSLatitudeRef?.value?.[0] || "";
      const lonRef = tags.GPSLongitudeRef?.value?.[0] || "";

      return {
        latitude: `${lat}° ${latRef}`,
        longitude: `${lon}° ${lonRef}`,
      };
    }
    return undefined;
  }
}

import { XmpTag, XmpTags } from "exifreader";

export interface ExifData {
  make?: string;
  model?: string;
  software?: string;

  width?: number;
  height?: number;
  dimensions?: string;
  orientation?: string;
  dateTime?: string;

  exposureTime?: string;
  fNumber?: string;
  isoSpeed?: string | number | XmpTags | number[] | XmpTag[];
  exposureProgram?: string;
  exposureBias?: string;
  meteringMode?: string;

  focalLength?: string;
  focalLength35mm?: number | string;
  lensModel?: string;

  gps?: {
    latitude?: string;
    longitude?: string;
    altitude?: string;
  };

  whiteBalance?: string;
  flash?: string;
  colorSpace?: string;
  sceneType?: string;
  lightSource?: string;
}

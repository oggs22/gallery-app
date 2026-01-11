import { Photo } from "@/core/domain/entities/Photo";
import { formatFileSize } from "@/presentation/utils/fileUtils";

export const usePhotoDetailAdapter = (photo: Photo | null) => {
  if (!photo) return null;

  const exif = photo.exifData;
  
  const createItem = (label: string, value: any) => {
    if (value === undefined || value === null || value === '') return null;
    return { label, value: String(value) };
  };

  const sections = [
    {
      title: 'Dispositivo',
      items: [
        createItem('Produttore', exif?.make),
        createItem('Modello', exif?.model),
        createItem('Software', exif?.software),
        createItem('Scattata il', exif?.dateTime), 
      ].filter(Boolean)
    },
    {
      title: 'Parametri di scatto',
      items: [
        createItem('ISO', exif?.isoSpeed),
        createItem('Esposizione', exif?.exposureTime ? `${exif.exposureTime}s` : null), 
        createItem('Apertura', exif?.fNumber), 
        createItem('Programma', exif?.exposureProgram),
        createItem('Compensazione EV', exif?.exposureBias !== "0" ? exif?.exposureBias : null),
        createItem('Misurazione', exif?.meteringMode),
        createItem('Bilanciamento Bianco', exif?.whiteBalance),
        createItem('Flash', exif?.flash),
      ].filter(Boolean)
    },
    {
      title: 'Ottica',
      items: [
        createItem('Lente', exif?.lensModel),
        createItem('Focale', exif?.focalLength),
        createItem('Equivalente 35mm', exif?.focalLength35mm)
      ].filter(Boolean)
    },
    {
      title: 'Posizione GPS',
      items: exif?.gps?.latitude ? [
        createItem('Latitudine', exif.gps.latitude),
        createItem('Longitudine', exif.gps.longitude),
      ].filter(Boolean) : []
    }
  ].filter(s => s.items.length > 0);

  return {
    name: photo.name,
    url: photo.url,
    extension: photo.name.split('.').pop()?.toUpperCase(),
    fileInfo: [
      createItem('Nome File', photo.name),
      createItem('Dimensione', formatFileSize(photo.size)),
      createItem('Tipo', photo.type),
      createItem('Dimensioni', exif?.dimensions),
    ].filter(Boolean),
    sections
  };
};
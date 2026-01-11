# Galleria di Foto

Gallery app with upload and EXIF details.

## Requirements
- Node.js 18+
- npm

## Setup
```sh
npm install
```

## Development
```sh
npm run dev
```

## Build
```sh
npm run build
```

## Quick notes
- Upload accepts images and shows a removable list.
- The gallery does not persist between sessions (MVP).

## Implemented features
- Drag & drop file upload.
- Support for JPEG, PNG, WebP, TIFF, and AVIF.
- Custom 404 page.

## Technologies used
- Vue 3 + Vite
- Pinia
- Tailwind CSS
- ExifReader

## Project structure (clean architecture lite)
- `src/core`: domain entities and services (business logic).
- `src/data`: repositories and data models.
- `src/presentation`: UI components, views, and stores.

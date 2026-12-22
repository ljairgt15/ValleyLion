const fs = require('fs');
const path = require('path');

const GALLERY_DIR = path.join(__dirname, '..', 'src', 'assets', 'gallery');
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'app', 'models', 'gallery-data.generated.ts');
const VALID_EXT = /\.(jpe?g|png|webp|gif)$/i;

function scanDirectory(dir, category = 'General') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let results = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Cada subcarpeta se vuelve una categoría/conjunto automáticamente
      const folderLabel = entry.name.charAt(0).toUpperCase() + entry.name.slice(1);
      results = results.concat(scanDirectory(fullPath, folderLabel));
    } else if (entry.isFile() && VALID_EXT.test(entry.name)) {
      const relativeFromSrc = path
        .relative(path.join(__dirname, '..', 'src'), fullPath)
        .split(path.sep)
        .join('/'); // Normaliza rutas en Windows y Linux

      results.push({
        url: relativeFromSrc,
        alt: `Academia León Andino - ${category}`,
        category
      });
    }
  }

  return results;
}

const images = fs.existsSync(GALLERY_DIR) ? scanDirectory(GALLERY_DIR) : [];

const fileContent = `// Archivo autogenerado por scripts/generate-gallery.js - No editar manualmente
export interface GalleryImage {
  url: string;
  alt: string;
  category: string;
}

export const GALLERY_IMAGES: ReadonlyArray<GalleryImage> = ${JSON.stringify(images, null, 2)};
`;

fs.writeFileSync(OUTPUT_FILE, fileContent, 'utf8');
console.log(`[Gallery] ${images.length} imágenes indexadas en ${OUTPUT_FILE}`);
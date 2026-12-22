const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const INPUT_DIR = path.join(__dirname, '..', 'raw-gallery');
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'assets', 'gallery');
const VALID_EXT = /\.(jpe?g|png|webp)$/i;
const MAX_DIMENSION = 1400; // px
const QUALITY = 80;

async function processDir(srcDir, destDir) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);

    if (entry.isDirectory()) {
      await processDir(srcPath, path.join(destDir, entry.name));
    } else if (entry.isFile() && VALID_EXT.test(entry.name)) {
      const baseName = path.parse(entry.name).name;
      const outPath = path.join(destDir, `${baseName}.webp`);

      // Salta si ya fue procesada antes
      if (fs.existsSync(outPath)) continue;

      await sharp(srcPath)
        .rotate() // Respeta orientación EXIF de fotos de celular
        .resize({
          width: MAX_DIMENSION,
          height: MAX_DIMENSION,
          fit: 'inside',
          withoutEnlargement: true
        })
        .webp({ quality: QUALITY })
        .toFile(outPath);

      const beforeKB = (fs.statSync(srcPath).size / 1024).toFixed(0);
      const afterKB = (fs.statSync(outPath).size / 1024).toFixed(0);
      console.log(`✓ ${entry.name}: ${beforeKB} KB -> ${afterKB} KB`);
    }
  }
}

(async () => {
  if (!fs.existsSync(INPUT_DIR)) {
    console.error('Crea la carpeta "raw-gallery" en la raíz y mete ahí tus fotos originales.');
    process.exit(1);
  }
  await processDir(INPUT_DIR, OUTPUT_DIR);
  console.log('Optimización completada.');
})();
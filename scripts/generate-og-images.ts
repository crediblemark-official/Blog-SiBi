import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve(process.cwd(), 'public/images/posts');
const OUT_DIR = path.resolve(process.cwd(), 'public/images/og');

async function generateOgImages() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const entries = await fs.readdir(SRC_DIR, { withFileTypes: true });
  const svgFiles = entries.filter((e) => e.isFile() && e.name.endsWith('.svg'));

  console.log(`Found ${svgFiles.length} SVG cover files. Converting to 1200x630 PNG...`);

  for (const file of svgFiles) {
    const srcPath = path.join(SRC_DIR, file.name);
    const outName = file.name.replace(/\.svg$/i, '.png');
    const outPath = path.join(OUT_DIR, outName);

    const svgBuffer = await fs.readFile(srcPath);
    await sharp(svgBuffer, { density: 150 })
      .resize(1200, 630, {
        fit: 'cover',
        position: 'center',
      })
      .flatten({ background: '#ffffff' })
      .png({ compressionLevel: 9, palette: false })
      .toFile(outPath);

    console.log(`  ✓ ${outName}`);
  }

  // Fallback default-og.png
  const fallbackSrc = path.join(SRC_DIR, 'creator-commerce-cover.svg');
  const fallbackOut = path.join(OUT_DIR, 'default-og.png');
  try {
    const svgBuffer = await fs.readFile(fallbackSrc);
    await sharp(svgBuffer, { density: 150 })
      .resize(1200, 630, { fit: 'cover', position: 'center' })
      .flatten({ background: '#ffffff' })
      .png({ compressionLevel: 9 })
      .toFile(fallbackOut);
    console.log('  ✓ default-og.png');
  } catch {
    // ignore if missing
  }

  console.log('Done generating OG PNG images.');
}

generateOgImages().catch((err) => {
  console.error('Failed to generate OG images:', err);
  process.exit(1);
});

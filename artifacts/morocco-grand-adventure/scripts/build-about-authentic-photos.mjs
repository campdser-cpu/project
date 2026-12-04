// ─────────────────────────────────────────────────────────────────────────────
// About page — real company photography (Dec 2026 refresh).
// Processes the genuine, user-supplied photographs (extracted from the
// supplied "About_Us_Morocco_Grand_Adventure.pdf" + the separate transport
// composite image) into the site's standard responsive derivatives
// (<name>-480w/-768w.webp + a full-size .webp, skipping any width larger
// than the source). Idempotent.
//
//   node scripts/build-about-authentic-photos.mjs
// ─────────────────────────────────────────────────────────────────────────────
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sharp = createRequire(path.join(root, 'package.json'))('sharp');

const DECODED = 'C:/Users/PC/AppData/Local/Temp/claude/c--Users-PC-Downloads-project/167e5e83-1527-485e-bfc0-6140dd902a7c/scratchpad/decoded';
const TRANSPORT_SRC = 'C:/Users/PC/Downloads/project/Marrakech-Tour-Company-Transport-768x432.jpg.jpeg';

async function makeDerivatives(srcPath, outBase, { widths = [480, 768], fullQuality = 82, stepQuality = 78, jpegCopy = false } = {}) {
  const img = sharp(srcPath).rotate(); // auto-orient per EXIF, then strip the tag
  const meta = await img.metadata();
  const w = meta.width;
  const buf = await img.toBuffer();

  await sharp(buf).webp({ quality: fullQuality, effort: 6 }).toFile(`${outBase}.webp`);
  const sizes = [`full ${fs.statSync(`${outBase}.webp`).size}B`];

  for (const target of widths) {
    if (w <= target) continue;
    await sharp(buf).resize({ width: target }).webp({ quality: stepQuality, effort: 6 }).toFile(`${outBase}-${target}w.webp`);
    sizes.push(`${target}w ${fs.statSync(`${outBase}-${target}w.webp`).size}B`);
  }

  if (jpegCopy) {
    await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile(`${outBase}.jpg`);
    sizes.push(`jpg ${fs.statSync(`${outBase}.jpg`).size}B`);
  }

  console.log(`${path.basename(outBase)} (${meta.width}x${meta.height} source, auto-oriented) -> ${sizes.join(', ')}`);
  return meta;
}

const guideDir = path.join(root, 'public/images/guide');
const aboutDir = path.join(root, 'public/images/about');
fs.mkdirSync(guideDir, { recursive: true });
fs.mkdirSync(aboutDir, { recursive: true });

// ── Team portraits (public/images/guide/) ──────────────────────────────────
await makeDerivatives(path.join(DECODED, '3_0_R_1366x2048.jpg'), path.join(guideDir, 'mohamed-boughrara-founder-sahara-portrait'), { jpegCopy: true });
await makeDerivatives(path.join(DECODED, '6_0_R_1073x1600.jpg'), path.join(guideDir, 'mohamed-boughrara-founder-kasbah-portrait'));
await makeDerivatives(path.join(DECODED, '8_0_R_2212x1661.jpg'), path.join(guideDir, 'mostapha-desert-guide-camel-portrait'));
await makeDerivatives(path.join(DECODED, '10_0_R_960x1280.jpg'), path.join(guideDir, 'mohamed-amraoui-desert-guide-portrait'));

// ── Sahara camp & tent gallery (public/images/about/) ───────────────────────
await makeDerivatives(path.join(DECODED, '14_0_R_1086x1448.jpg'), path.join(aboutDir, 'camp-night-firepit'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '16_0_R_1080x1080.jpg'), path.join(aboutDir, 'camp-tent-velvet'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '18_0_R_1080x1350.jpg'), path.join(aboutDir, 'camp-tent-beige'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '20_0_R_1080x1080.jpg'), path.join(aboutDir, 'camp-tent-royal'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '22_0_R_1080x1350.jpg'), path.join(aboutDir, 'camp-mirror-nook'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '24_0_R_1568x2352.jpg'), path.join(aboutDir, 'camp-dunes-landscape'), { widths: [480, 768, 1200] });
await makeDerivatives(path.join(DECODED, '26_0_R_1080x1350.jpg'), path.join(aboutDir, 'camp-caravan-aerial'), { widths: [480, 768, 1080] });
await makeDerivatives(path.join(DECODED, '28_0_R_1449x2576.jpg'), path.join(aboutDir, 'camp-sunset-silhouettes'), { widths: [480, 768, 1200] });

// ── Transport fleet composite (public/images/about/) — preserve as-is, no upscale ──
await makeDerivatives(TRANSPORT_SRC, path.join(aboutDir, 'transport-fleet'), { widths: [480], fullQuality: 88, stepQuality: 82, jpegCopy: true });

console.log('Done.');

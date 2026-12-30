// @ts-check
/**
 * Bakes the hero artwork with an eased, curved fade for each theme.
 * Run from the repo root before rendering hero.config.json:
 *   node .github/hero/fade-art.mjs
 * Needs Playwright (local or global install).
 */
import { execSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const SOURCE = 'src/public/forward-together/assets/agricultural-frontier.webp';
const CANVAS = { w: 1280, h: 640, scale: 2 };
/** Left edge of the art box as a fraction of the canvas: (split - 14) / 100. */
const BOX_START = 0.39;

/**
 * start/end: x positions (canvas px) where the art begins and becomes solid,
 * for the sky (top) and the fields (bottom). gamma < 1 lifts tones inside the
 * fade so deep blue dissolves through light sky rather than grey.
 */
const THEMES = {
  light: { sky: [560, 990], field: [505, 860], gamma: 0.3 },
  dark: { sky: [500, 900], field: [500, 800], gamma: 1 },
};

/** @returns {{ chromium: import('playwright').BrowserType }} */
function loadPlaywright() {
  try {
    return createRequire(join(process.cwd(), 'package.json'))('playwright');
  } catch {
    const root = execSync('npm root -g').toString().trim();
    return createRequire(join(root, 'noop.js'))('playwright');
  }
}

/** Runs in the browser. Returns a WebP data URL with alpha. */
async function bake({ src, canvas, boxStart, theme }) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const { w, h, scale } = canvas;
  const W = Math.round(w * (1 - boxStart) * scale);
  const H = h * scale;
  const out = new OffscreenCanvas(W, H);
  const ctx = out.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  const cover = Math.max(W / img.width, H / img.height);
  ctx.drawImage(img, W - img.width * cover, (H - img.height * cover) / 2, img.width * cover, img.height * cover);

  const px = ctx.getImageData(0, 0, W, H);
  const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const clamp = (t) => Math.min(1, Math.max(0, t));
  const mix = (a, b, t) => a + (b - a) * t;
  for (let y = 0; y < H; y++) {
    const drop = smoother(y / (H - 1));
    const start = mix(theme.sky[0], theme.field[0], drop);
    const end = mix(theme.sky[1], theme.field[1], drop);
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const alpha = smoother(clamp((boxStart * w + x / scale - start) / (end - start)));
      const lift = mix(theme.gamma, 1, alpha);
      for (let c = 0; c < 3; c++) px.data[i + c] = 255 * (px.data[i + c] / 255) ** lift;
      const dither = alpha > 0 && alpha < 1 ? Math.random() - 0.5 : 0;
      px.data[i + 3] = alpha * 255 + dither;
    }
  }
  ctx.putImageData(px, 0, 0);
  const blob = await out.convertToBlob({ type: 'image/webp', quality: 0.92 });
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });
}

const src = `data:image/webp;base64,${(await readFile(SOURCE)).toString('base64')}`;
const browser = await loadPlaywright().chromium.launch();
const page = await browser.newPage();
await Promise.all(
  Object.entries(THEMES).map(async ([name, theme]) => {
    const url = await page.evaluate(bake, { src, canvas: CANVAS, boxStart: BOX_START, theme });
    const file = `.github/hero/art-${name}.webp`;
    await writeFile(file, Buffer.from(url.split(',')[1], 'base64'));
    console.log(`→ ${file}`);
  }),
);
await browser.close();

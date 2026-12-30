/**
 * Grades the restaurant photos in public/ from the untouched originals.
 *
 *   node scripts/enhance-atrium-photos.mjs            all photos
 *   node scripts/enhance-atrium-photos.mjs hero bar   only these
 *
 * Originals live in _backup_atrium_originals/ (git-ignored) and are always the
 * input, so running it again never grades a photo twice. A photo that has no
 * original yet is copied there first. To put a new photo on the site, delete its
 * old original, overwrite the file in public/images, then run this.
 */
import { copyFile, mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const BACKUP = '_backup_atrium_originals';
const FOLDERS = ['images', 'images/menu', 'images/stock'];

const GRADE = { gain: 1.07, offset: -8, brightness: 1.03, saturation: 1.12, warmth: 0.012 };
const SHARPEN = { sigma: 1.15, m1: 0.75, m2: 2.1 };

/**
 * Most files were sharpened or graded once before they got here, so the settings
 * above are the ceiling and each photo gets as much of them as it can take.
 * These are the exceptions, judged by eye.
 */
const TUNE = {
  arrabbiata: { sharpen: 0.2 }, // compression blocks in the source
  basta: { sharpen: 0.2 },
  hero: { warmth: 0.03 }, // greenish evening light on the cheese
  bar: { sharpen: 0.4 },
  stapici: { sharpen: 0.4 },
  tuborg: { sharpen: 0.3 },
  'piletina-sampinjoni': { sharpen: 0.4 },
  'quattro-stagioni': { sharpen: 0.5 },
  losos: { sharpen: 0.6 },
  tortilja: { sharpen: 0.6, lift: 0.95 }, // pale dough, already bright
  'formaggi-pasta': { warmth: 0.045, lift: 1.1 }, // grey-green light
};

/** How crisp the sharpest tenth of the photo already is, and how much of it is at full colour. */
async function inspect(data, width, height) {
  const grey = (x, y) => { const i = (y * width + x) * 3; return data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114; };
  const tiles = [];
  for (let ty = 1; ty + 33 < height; ty += 32) {
    for (let tx = 1; tx + 33 < width; tx += 32) {
      let energy = 0;
      for (let y = ty; y < ty + 32; y += 2) {
        for (let x = tx; x < tx + 32; x += 2) energy += (4 * grey(x, y) - grey(x - 1, y) - grey(x + 1, y) - grey(x, y - 1) - grey(x, y + 1)) ** 2;
      }
      tiles.push(Math.sqrt(energy / 256));
    }
  }
  const top = tiles.sort((a, b) => b - a).slice(0, Math.ceil(tiles.length / 10));
  let full = 0;
  for (let i = 0; i < data.length; i += 3) {
    if (Math.max(data[i], data[i + 1], data[i + 2]) > 200 && Math.min(data[i], data[i + 1], data[i + 2]) < 25) full += 1;
  }
  return { crispness: top.reduce((sum, n) => sum + n, 0) / top.length, fullColour: (full * 3) / data.length };
}

/**
 * linear(1.07, -8) and the brightness lift as one curve, with a shoulder instead of
 * a hard clip: plain linear() turns everything above 246 into flat white, and most
 * of these dishes are on white tables.
 */
function curve(tint, lift) {
  const channelGain = tint * lift;
  const KNEE = 205;
  const line = (x) => (x * GRADE.gain + GRADE.offset) * GRADE.brightness * channelGain;
  const start = (KNEE / GRADE.brightness / channelGain - GRADE.offset) / GRADE.gain;
  const slope = GRADE.gain * GRADE.brightness * channelGain;
  const span = 255 - start;
  const room = 255 - KNEE;
  // Leaves the knee at the line's slope and lands on 255 at 255.
  const power = (slope * span) / room;
  return Uint8Array.from({ length: 256 }, (_, x) => {
    const y = x <= start ? line(x) : KNEE + room * (1 - (1 - (x - start) / span) ** power);
    return Math.max(0, Math.min(255, Math.round(y)));
  });
}

async function enhance(original, target, tune = {}) {
  const { data, info } = await sharp(original).rotate().removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const { crispness, fullColour } = await inspect(data, info.width, info.height);
  const strength = tune.sharpen ?? Math.min(1, Math.max(0.25, 40 / crispness));
  const saturation = fullColour > 0.04 ? 1.04 : GRADE.saturation;

  const { warmth = GRADE.warmth, lift = 1 } = tune;
  const curves = [curve(1 + warmth, lift), curve(1, lift), curve(1 - warmth, lift)];
  for (let i = 0; i < data.length; i += 1) data[i] = curves[i % 3][data[i]];
  const output = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .modulate({ saturation: saturation })
    .sharpen({ sigma: SHARPEN.sigma, m1: SHARPEN.m1 * strength, m2: SHARPEN.m2 * strength })
    .webp({ quality: 93, smartSubsample: false, effort: 5 })
    .toBuffer();
  await writeFile(target, output);
  return { width: info.width, height: info.height, bytes: output.length, strength, saturation };
}

const only = process.argv.slice(2);
const jobs = [];
for (const folder of FOLDERS) {
  for (const file of await readdir(path.join('public', folder))) {
    const { name, ext } = path.parse(file);
    if (ext === '.webp' && (!only.length || only.includes(name))) jobs.push({ folder, file, name });
  }
}

const rows = [];
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const target = path.join('public', job.folder, job.file);
    const original = path.join(BACKUP, job.folder, job.file);
    if (!existsSync(original)) {
      await mkdir(path.dirname(original), { recursive: true });
      await copyFile(target, original);
    }
    const before = await sharp(original).metadata();
    const after = await enhance(original, target, TUNE[job.name]);
    rows.push({
      photo: `${job.folder}/${job.file}`,
      original: `${before.width}x${before.height}`,
      'original KB': Math.round((await stat(original)).size / 1024),
      processed: `${after.width}x${after.height}`,
      'processed KB': Math.round(after.bytes / 1024),
      sharpening: `${Math.round(after.strength * 100)}%`,
      saturation: after.saturation,
      small: before.width < 900 ? 'under 900 px' : '',
    });
  }
}
sharp.concurrency(1);
await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, worker));
console.table(rows.sort((a, b) => a.photo.localeCompare(b.photo)));

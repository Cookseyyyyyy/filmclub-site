#!/usr/bin/env node
// One-shot: copies videos + poster images out of the original PowerPoint
// (extracted to .tmp-pptx/extracted/ppt/media) into public/media/ with
// friendly filenames the app expects.

import { existsSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const src = join(root, '.tmp-pptx', 'extracted', 'ppt', 'media');
const out = join(root, 'public', 'media');
const postersOut = join(out, 'posters');

if (!existsSync(src)) {
  console.error(
    `Source folder not found: ${src}\n` +
      `Place the .pptx and extract it to .tmp-pptx/extracted before running this script.`
  );
  process.exit(1);
}

mkdirSync(out, { recursive: true });
mkdirSync(postersOut, { recursive: true });

// Mapping derived from the slide -> media relationships in the original deck.
const videoMap = {
  'media1.mp4': 'chaos-kitchen.mp4',
  'media2.mp4': 'big-house.mp4',
  'media3.mp4': 'foley.mp4',
  'media4.mp4': 'merida.mp4',
  'media5.mp4': 'wet-dress.mp4',
  'media6.m4v': 'zombie-fairy.m4v',
};

const posterMap = {
  'image7.jpg': 'spirited-away.jpg',
  'image8.jpg': 'fantasia.jpg',
  'image9.jpg': 'mr-fox.jpg',
  'image10.jpg': 'boxtrolls.jpg',
  'image11.png': 'merida.png',
  'image12.png': 'merida-tailoring.png',
  'image13.png': 'zombie-fairy.png',
};

let copied = 0;
for (const [from, to] of Object.entries(videoMap)) {
  const fromPath = join(src, from);
  if (!existsSync(fromPath)) {
    console.warn(`  skip (missing): ${from}`);
    continue;
  }
  copyFileSync(fromPath, join(out, to));
  console.log(`  video : ${from}  ->  media/${to}`);
  copied++;
}

for (const [from, to] of Object.entries(posterMap)) {
  const fromPath = join(src, from);
  if (!existsSync(fromPath)) {
    console.warn(`  skip (missing): ${from}`);
    continue;
  }
  copyFileSync(fromPath, join(postersOut, to));
  console.log(`  poster: ${from}  ->  media/posters/${to}`);
  copied++;
}

console.log(`\nCopied ${copied} files into public/media/.`);

// Tidy up the temp extraction folder so it doesn't sit in the workspace.
const tmp = join(root, '.tmp-pptx');
if (existsSync(tmp)) {
  rmSync(tmp, { recursive: true, force: true });
  console.log('Removed .tmp-pptx/.');
}

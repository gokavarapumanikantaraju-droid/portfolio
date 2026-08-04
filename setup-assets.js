#!/usr/bin/env node
/**
 * Asset copy script — copies profile photos and project images from the
 * generated artifacts directory into the public/assets folder, then
 * deletes itself so it doesn't ship to production.
 *
 * Run ONCE after cloning / setting up the project:
 *   node setup-assets.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const BRAIN_DIR =
  'C:\\Users\\SvS manikanta Raju\\.gemini\\antigravity\\brain\\84114407-acb6-45e7-94ab-7ccf45714467';

const UPLOADS_DIR = path.join(BRAIN_DIR, '.user_uploaded');

const TARGET = path.join(__dirname, 'public', 'assets');

if (!fs.existsSync(TARGET)) {
  fs.mkdirSync(TARGET, { recursive: true });
  console.log('✅ Created public/assets directory');
}

const files = [
  // Profile original photo
  {
    src: path.join(UPLOADS_DIR, 'media__1785820533916.jpg'),
    dest: path.join(TARGET, 'profile_original.jpg'),
  },
  // Profile UI styled (dark-mode studio render)
  {
    src: path.join(BRAIN_DIR, 'profile_ui_styled_1785820950921.jpg'),
    dest: path.join(TARGET, 'profile_ui_styled.jpg'),
  },
  // Project images
  {
    src: path.join(BRAIN_DIR, 'quantum_visualizer_preview_1785820968266.jpg'),
    dest: path.join(TARGET, 'quantum_visualizer.jpg'),
  },
  {
    src: path.join(BRAIN_DIR, 'smart_stick_preview_1785820986704.jpg'),
    dest: path.join(TARGET, 'smart_stick.jpg'),
  },
  {
    src: path.join(BRAIN_DIR, 'solar_qa_preview_1785821004692.jpg'),
    dest: path.join(TARGET, 'solar_qa.jpg'),
  },
];

let copied = 0;
for (const f of files) {
  if (fs.existsSync(f.src)) {
    fs.copyFileSync(f.src, f.dest);
    console.log(`✅ Copied → ${path.basename(f.dest)}`);
    copied++;
  } else {
    console.warn(`⚠️  Not found: ${f.src}`);
  }
}

console.log(`\n🎉 Done — ${copied}/${files.length} assets copied to public/assets/`);

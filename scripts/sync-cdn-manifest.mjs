#!/usr/bin/env node
/**
 * Regenerate src/lib/cdn-asset-manifest.json from public/ files over 4 MB.
 * Run after adding large media, then: npm run cdn:upload && npm run build:swa
 */
import fs from 'node:fs';
import path from 'node:path';
import { manifestPath, publicDir } from './lib/env.mjs';

const sizeThresholdBytes = 4 * 1024 * 1024;
const manifest = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (fs.statSync(fullPath).size > sizeThresholdBytes) {
      manifest.push(`/${path.relative(publicDir, fullPath).split(path.sep).join('/')}`);
    }
  }
}

walk(publicDir);
manifest.sort();

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Updated ${manifestPath} (${manifest.length} files > 4 MB).`);

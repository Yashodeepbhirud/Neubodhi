#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { manifestPath, publicDir } from './lib/env.mjs';

if (process.env.SWA_STRIP_LARGE_ASSETS !== 'true') {
  process.exit(0);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

for (const assetPath of manifest) {
  const fullPath = path.join(publicDir, assetPath.replace(/^\//, ''));
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

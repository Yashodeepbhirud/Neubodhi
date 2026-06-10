#!/usr/bin/env node
/**
 * Upload files listed in src/lib/cdn-asset-manifest.json to Azure Blob Storage.
 * Requires .env: NEXT_PUBLIC_CDN_URL and AZURE_STORAGE_KEY
 * Usage: npm run cdn:upload
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { getStorageTarget, manifestPath, publicDir } from './lib/env.mjs';

const { account, container, accountKey } = getStorageTarget();

if (!account || !container) {
  console.error('Set NEXT_PUBLIC_CDN_URL in .env.');
  process.exit(1);
}

if (!accountKey) {
  console.error('Set AZURE_STORAGE_KEY in .env (Storage account → Access keys).');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
console.log(`Uploading ${manifest.length} files to ${account}/${container}...`);

let uploaded = 0;

for (const assetPath of manifest) {
  const blobName = assetPath.replace(/^\//, '');
  const localPath = path.join(publicDir, blobName);

  if (!fs.existsSync(localPath)) {
    console.warn(`skip missing: ${assetPath}`);
    continue;
  }

  const result = spawnSync(
    'az',
    [
      'storage',
      'blob',
      'upload',
      '--account-name',
      account,
      '--account-key',
      accountKey,
      '--container-name',
      container,
      '--name',
      blobName,
      '--file',
      localPath,
      '--overwrite',
      '--auth-mode',
      'key',
      '--output',
      'none',
    ],
    { stdio: ['inherit', 'pipe', 'pipe'] },
  );

  if (result.status !== 0) {
    process.stderr.write(result.stderr?.toString() ?? 'Upload failed.\n');
    process.exit(result.status ?? 1);
  }

  uploaded += 1;
  console.log(`✓ ${blobName}`);
}

console.log(`Done. ${uploaded} files at https://${account}.blob.core.windows.net/${container}/`);

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function loadProjectEnv() {
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separator = trimmed.indexOf('=');
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export function parseCdnUrl(cdnUrl) {
  try {
    const { hostname, pathname } = new URL(cdnUrl);
    return {
      account: hostname.split('.')[0],
      container: pathname.replace(/^\//, '').split('/')[0],
    };
  } catch {
    return { account: '', container: '' };
  }
}

export function getStorageTarget() {
  loadProjectEnv();
  const fromCdn = parseCdnUrl(process.env.NEXT_PUBLIC_CDN_URL ?? '');
  return {
    account: process.env.AZURE_STORAGE_ACCOUNT ?? fromCdn.account,
    container: process.env.AZURE_STORAGE_CONTAINER ?? fromCdn.container,
    accountKey: process.env.AZURE_STORAGE_KEY?.trim() ?? '',
  };
}

export const projectRoot = root;
export const publicDir = path.join(root, 'public');
export const manifestPath = path.join(root, 'src/lib/cdn-asset-manifest.json');

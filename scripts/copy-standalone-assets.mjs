import { cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const standaloneDir = path.join(root, '.next', 'standalone');

if (!existsSync(path.join(standaloneDir, 'server.js'))) {
  console.log('No standalone build found; skipping asset copy.');
  process.exit(0);
}

await cp(path.join(root, '.next', 'static'), path.join(standaloneDir, '.next', 'static'), {
  recursive: true,
});
await cp(path.join(root, 'public'), path.join(standaloneDir, 'public'), { recursive: true });

console.log('Copied .next/static and public into .next/standalone for Azure SWA.');

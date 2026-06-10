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

const swaConfig = path.join(root, 'staticwebapp.config.json');
if (existsSync(swaConfig)) {
  await cp(swaConfig, path.join(standaloneDir, 'staticwebapp.config.json'));
}

console.log('Copied .next/static, public, and staticwebapp.config.json into .next/standalone for Azure SWA.');

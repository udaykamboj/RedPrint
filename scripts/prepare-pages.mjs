import { copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const directories = ['assets', 'brand', 'data', 'images', 'inner-green-assets', 'landing-pages', 'shaders', 'workshop-codex-hero'];
const localAsset = new RegExp(`(["'])/((?:${directories.join('|')})/[^"'\\s]+)`, 'g');

// Vite prefixes bundled resources. The standalone scenes are copied as-is
// from public/ and also need their root-relative resources under /RedPrint/.
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const filename = path.join(entry.parentPath, entry.name);
  if (entry.name === 'index.html' && entry.parentPath === dist.pathname.replace(/\/$/, '')) continue;
  if (!entry.name.endsWith('.html') && !filename.includes(`${path.sep}workshop-codex-hero${path.sep}`)) continue;
  const source = await readFile(filename, 'utf8');
  const updated = source.replace(localAsset, '$1/RedPrint/$2');
  if (source !== updated) await writeFile(filename, updated);
}

await copyFile(new URL('index.html', dist), new URL('404.html', dist));

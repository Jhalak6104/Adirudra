// Publishes assets/motion.js under a content-addressed name, e.g.
// public/js/motion.4f2a9c1b7e03.js, and records that path in lib/motion-asset.json
// for the layout to reference.
//
// Why: the script is served straight from /public with a long Cache-Control
// (Hostinger sends public, max-age=604800). At a fixed path, a CDN or a browser
// that cached one build keeps serving it for up to a week after a deploy. That
// is exactly how a pre-rewrite copy of motion.js stayed live: it initialised
// only on DOMContentLoaded, never ran under <Script strategy="beforeInteractive">
// (which renders an async tag), so html.intro-play was never removed and the
// opaque intro curtain covered the whole site.
//
// With the hash in the filename, changed content means a new URL, so a stale
// copy can never be served in place of a new one. It also makes the file safe
// to cache forever.
//
// Runs automatically via the prebuild and predev npm scripts.

import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(root, 'assets', 'motion.js');
const OUT_DIR = path.join(root, 'public', 'js');
const MANIFEST = path.join(root, 'lib', 'motion-asset.json');

const HASHED = /^motion\.[0-9a-f]{12}\.js$/;

// Normalise line endings so the hash is the same on every machine regardless of
// git's autocrlf setting, and so the bytes served match the bytes hashed.
const code = (await readFile(SOURCE, 'utf8')).replace(/\r\n/g, '\n');
const hash = createHash('sha256').update(code).digest('hex').slice(0, 12);
const filename = `motion.${hash}.js`;

await mkdir(OUT_DIR, { recursive: true });

// Drop hashed copies from earlier builds so public/js holds exactly one.
const existing = await readdir(OUT_DIR).catch(() => []);
for (const file of existing) {
  if (HASHED.test(file) && file !== filename) {
    await unlink(path.join(OUT_DIR, file));
  }
}

await writeFile(path.join(OUT_DIR, filename), code, 'utf8');
await writeFile(MANIFEST, `${JSON.stringify({ src: `/js/${filename}` }, null, 2)}\n`, 'utf8');

console.log(`motion.js → /js/${filename}`);

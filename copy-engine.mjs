import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const source = join(root, 'node_modules', '@mizarjp', 'yaneuraou.k-p');
const lib = join(source, 'lib');
const destination = join(root, 'engine');

if (!existsSync(lib) || !statSync(lib).isDirectory()) {
  throw new Error(`YaneuraOu package assets were not found: ${lib}. Check npm install and package.json.`);
}
mkdirSync(destination, { recursive: true });
// Copy every published runtime asset, not a hard-coded subset. The Emscripten
// loader may request worker/wasm/support files whose names vary by package build.
for (const entry of readdirSync(lib)) {
  cpSync(join(lib, entry), join(destination, entry), { recursive: true });
}
for (const file of ['LICENSE.md', 'README.md']) {
  const from = join(source, file);
  if (existsSync(from)) cpSync(from, join(destination, file));
}
const runtime = readdirSync(destination);
if (!runtime.some(name => /^yaneuraou\.k-p.*\.js$/.test(name))) {
  throw new Error('YaneuraOu JavaScript loader was not found in package lib/.');
}
if (!runtime.some(name => /\.wasm$/.test(name))) {
  throw new Error('YaneuraOu WebAssembly binary was not found in package lib/.');
}
console.log(`YaneuraOu runtime copied to ./engine (${runtime.length} files)`);

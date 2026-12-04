import { cpSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const source = join(root, 'node_modules/@mizarjp/yaneuraou.k-p');
const destination = join(root, 'engine');
mkdirSync(destination, { recursive: true });
for (const file of ['yaneuraou.k-p.js', 'yaneuraou.k-p.wasm', 'yaneuraou.k-p.worker.js']) {
  cpSync(join(source, 'lib', file), join(destination, file));
}
for (const file of ['LICENSE.md', 'README.md']) {
  cpSync(join(source, file), join(destination, file));
}
console.log('YaneuraOu WASM engine copied to ./engine');

import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.wasm':'application/wasm', '.txt':'text/plain; charset=utf-8' };
const server = http.createServer((req,res)=>{
  // Required for SharedArrayBuffer / threaded WebAssembly.
  res.setHeader('Cross-Origin-Opener-Policy','same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy','require-corp');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const relative = pathname === '/' ? 'index.html' : normalize(pathname).replace(/^([/\\])+/, '');
  const file = join(root, relative);
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}); res.end('Not found'); return;
  }
  res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');
  createReadStream(file).pipe(res);
});
const port = Number(process.env.PORT || 4173);
server.listen(port,'0.0.0.0',()=>console.log(`SHOGI LAB: http://localhost:${port} (同じWi-FiのiPadからはPCのLAN IPアドレスを使用)`));

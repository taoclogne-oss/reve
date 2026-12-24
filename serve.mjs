import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const racine = path.resolve(import.meta.dirname, process.argv[2] || 'dist'), port = +(process.argv[3] || 4180);
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
http.createServer((q, r) => {
  let f = path.join(racine, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(racine)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  const ok = fs.existsSync(f); if (!ok) f = path.join(racine, '404.html');
  if (!fs.existsSync(f)) { r.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Introuvable'); return; }
  r.writeHead(ok ? 200 : 404, { 'content-type': T[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port} → ${racine}`));

// Local server: static files plus the chat function. Run `npm run dev`.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { POST } from '../api/chat.js';
const root = new URL('../public/', import.meta.url), port = +process.env.PORT || 8144;
const types = { html: 'text/html; charset=utf-8', js: 'text/javascript', jpg: 'image/jpeg' };
http.createServer(async (req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  if (path === '/api/chat' && req.method === 'POST') {
    const chunks = []; for await (const c of req) chunks.push(c);
    const r = await POST(new Request('http://' + req.headers.host + path, { method: 'POST', headers: req.headers, body: Buffer.concat(chunks) }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    try { for await (const c of r.body) res.write(c); } catch {}
    return res.end();
  }
  const file = new URL('.' + (path === '/' ? '/index.html' : path), root);
  try { if (!file.href.startsWith(root.href)) throw 0; const data = await readFile(file); res.writeHead(200, { 'content-type': types[file.pathname.split('.').pop()] || 'text/plain', 'cache-control': 'no-store' }); res.end(data); }
  catch { res.writeHead(404); res.end('Not found'); }
}).listen(port, () => console.log('http://localhost:' + port));

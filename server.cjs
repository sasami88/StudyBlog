const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.pdf': 'application/pdf', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.tex': 'text/plain; charset=utf-8' };
const server = http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400); response.end('Bad request'); return; }
  const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
  const filename = path.resolve(__dirname, relative);
  const allowed = relative === 'index.html' || /^(0_html|1_pdf|2_image|3_tex)\//.test(relative);
  const contentType = types[path.extname(filename).toLowerCase()];
  if (!allowed || !contentType || !filename.startsWith(__dirname + path.sep) || relative.split(/[\\/]/).some(part => part.startsWith('.')) || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(404); response.end('Not found'); return;
  }
  fs.readFile(filename, (error, data) => {
    if (error) { response.writeHead(error.code === 'ENOENT' ? 404 : 500); response.end('Unable to read file'); return; }
    response.writeHead(200, { 'Content-Type': contentType, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : data);
  });
});
server.listen(4173, '127.0.0.1', () => console.log('Physics notebook: http://127.0.0.1:4173'));

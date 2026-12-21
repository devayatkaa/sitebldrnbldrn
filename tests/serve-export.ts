import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';

const root = resolve('out');
const types: Record<string,string> = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'};
export default async function serveExport() {
  const server = createServer((req, res) => {
    const path = new URL(req.url!, 'http://localhost').pathname;
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : path === '/portfolio' ? '/portfolio.html' : path));
    if (!file.startsWith(root + sep) || !statSync(file, {throwIfNoEntry:false})?.isFile()) {
      res.writeHead(404).end();
      return;
    }
    res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
    createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
  await new Promise<void>(resolve => server.listen(Number(process.env.PREVIEW_PORT || 3100), '127.0.0.1', resolve));
  return () => server.close();
}

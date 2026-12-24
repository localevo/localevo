import { readdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

// Serve only the built files on loopback. Mirror the path-prefix rules in _headers.
const root = new URL('../dist/', import.meta.url);
const files = new Map();
for (const item of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!item.isFile() || ['_headers', '_redirects'].includes(item.name)) continue;
  const file = join(item.parentPath, item.name);
  const key = '/' + relative(fileURLToPath(root), file).replaceAll('\\', '/');
  files.set(key, file);
}
// The current Pages migration uses exact paths and permanent redirects only.
const redirects = new Map(readFileSync(new URL('_redirects', root), 'utf8').trim()
  .split(/\r?\n/).map((line) => {
    const [from, to, status] = line.split(/\s+/);
    if (status !== '301' || !files.has(to + 'index.html')) throw new Error(line);
    return [from, to];
  }));
const rules = readFileSync(new URL('_headers', root), 'utf8').trim()
  .split(/\r?\n\r?\n/).map((block) => {
    const [pattern, ...lines] = block.split(/\r?\n/);
    const headers = lines.map((line) => line.trim().split(': '));
    return { prefix: pattern.slice(0, -1), headers };
  });
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
};

export const server = createServer((req, res) => {
  const [path] = req.url.split('?');
  if (redirects.has(path) || files.has(path + '/index.html')) {
    const target = redirects.get(path) ?? path + '/';
    res.writeHead(301, { Location: target + req.url.slice(path.length) });
    res.end();
    return;
  }
  const key = path.endsWith('/') ? path + 'index.html' : path;
  const file = files.get(key) ?? files.get('/404.html');
  for (const { prefix, headers } of rules) {
    if (path.startsWith(prefix)) {
      for (const [name, value] of headers) res.setHeader(name, value);
    }
  }
  res.writeHead(files.has(key) ? 200 : 404, {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
  });
  res.end(readFileSync(file));
});

const port = Number(process.env.PORT ?? 4321);
server.listen(port, '127.0.0.1', () => {
  console.log('Localevo http://127.0.0.1:' + server.address().port);
});

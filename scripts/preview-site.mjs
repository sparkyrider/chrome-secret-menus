#!/usr/bin/env node
// Serve only the generated project at the same subpath used by Pages.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {base} from './site-layout.mjs';

const root = fileURLToPath(new URL('../_site', import.meta.url));
if (!existsSync(root + base + 'index.html')) throw Error('Run npm run build before previewing.');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain',
};
createServer(async (req,res) => {
  const path = req.url.split('?')[0];
  if (path === '/' || path === base.slice(0,-1)) return res.writeHead(302,{Location:base}).end();
  if (!path.startsWith(base) || !/^\/[\w./-]+$/.test(path) || path.includes('..')) return res.writeHead(404).end();
  const target = path.endsWith('/') ? path + 'index.html' : path;
  const type = types[extname(target)];
  if (!type) return res.writeHead(404).end();
  try {
    const content = await readFile(root + target);
    res.writeHead(200, {'Content-Type':type, 'Cache-Control':'no-cache'}).end(content);
  } catch {
    res.writeHead(404).end('Page not found');
  }
}).listen(4173, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:4173' + base));

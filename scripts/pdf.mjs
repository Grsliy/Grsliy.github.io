// Prints the built page to Asset/Guntur-Sulistyo-CV.pdf with Chrome.
// Set CHROME_PATH if Chrome is installed somewhere else.
import { createServer } from 'node:http';
import { readFile, stat, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'Asset', 'Guntur-Sulistyo-CV.pdf');
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.');

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const server = createServer(async (req, res) => {
  const name = req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0].slice(1));
  const file = path.join(root, name);
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  try { const data = await readFile(file); res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' }).end(data); }
  catch { res.writeHead(404).end(); }
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));

const profile = await mkdtemp(path.join(tmpdir(), 'cv-pdf-'));
await rm(out, { force: true });
try {
  await promisify(execFile)(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', `--user-data-dir=${profile}`,
    '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${out}`,
    `http://127.0.0.1:${server.address().port}/`], { timeout: 90000 });
  console.log(`Built ${path.relative(root, out)} (${(await stat(out)).size} bytes)`);
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }).catch(() => {});
}

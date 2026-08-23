import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(repositoryRoot, 'dist');
const skipBuild = process.argv.includes('--no-build');
const port = Number.parseInt(process.env.REFERRAL_PORT ?? '4173', 10);

if (!skipBuild) await build();

const mimeTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml']
]);

const server = createServer(async (request, response) => {
  try {
    const requestUrl = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const decodedPath = decodeURIComponent(requestUrl.pathname);
    const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    let filePath = path.resolve(outputRoot, relativePath);

    if (!filePath.startsWith(`${outputRoot}${path.sep}`) && filePath !== outputRoot) {
      response.writeHead(403).end('Forbidden');
      return;
    }

    if (!existsSync(filePath) || (await stat(filePath)).isDirectory()) {
      filePath = path.join(outputRoot, 'index.html');
    }

    response.writeHead(200, {
      'Content-Type': mimeTypes.get(path.extname(filePath)) ?? 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    createReadStream(filePath).pipe(response);
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(`Server error: ${error.message}`);
  }
});

server.on('error', (error) => {
  console.error(`SERVER_FAILED ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, '127.0.0.1', () => {
  console.log(`REFERRAL_GUIDE_URL=http://127.0.0.1:${port}`);
  console.log('Press Ctrl+C to stop.');
});

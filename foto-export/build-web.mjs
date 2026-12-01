import { build } from 'esbuild';
import { mkdirSync, rmSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
rmSync('www', { recursive: true, force: true }); mkdirSync('www');
await build({ entryPoints: ['native.js'], bundle: true, minify: true, format: 'iife', outfile: 'www/native.js' });
for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png']) copyFileSync(f, 'www/' + f);
// En el APK no se usa service worker y se carga el puente nativo antes que la app.
let html = readFileSync('index.html', 'utf8').replace('<script>', '<script src="native.js"></script>\n<script>');
html = html.replace(/if \('serviceWorker' in navigator\)[^\n]*\n/, '');
writeFileSync('www/index.html', html);

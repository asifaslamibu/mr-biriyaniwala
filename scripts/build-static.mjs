// Copies only the public static files into public/ for static hosts such as Vercel.
// Server code, docs, exports and the owner dashboard stay out of the deploy.
import fs from 'node:fs/promises';
const root = new URL('../', import.meta.url), out = new URL('public/', root);
await fs.rm(out, { recursive: true, force: true });
for (const item of ['index.html', 'privacy.html', 'robots.txt', 'sitemap.xml', 'css', 'js', 'media', 'data/catalog.json'])
  await fs.cp(new URL(item, root), new URL(item, out), { recursive: true });
console.log('Static site built in public/');

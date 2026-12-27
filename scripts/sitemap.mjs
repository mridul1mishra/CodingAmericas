// Writes sitemap.xml and robots.txt. Runs automatically after `npm run build`.
// The page list comes from the build itself, so it always matches the real pages.
import { readFile, writeFile } from 'node:fs/promises';
import { SITE } from '../src/app/site.config.ts';

const root = new URL('../', import.meta.url);
const { routes } = JSON.parse(
  await readFile(new URL('dist/codingamericas/prerendered-routes.json', root), 'utf8'),
);
const pages = Object.keys(routes).sort();
if (!pages.includes('/')) throw new Error('The home page is missing from the build.');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `  <url><loc>${new URL(path, SITE.url).href}</loc></url>`).join('\n')}
</urlset>
`;
const robots = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', SITE.url).href}
`;

// "dist" is what you upload. "public" makes the files visible while running `npm start`.
for (const folder of ['dist/codingamericas/browser/', 'public/']) {
  await writeFile(new URL(`${folder}sitemap.xml`, root), sitemap);
  await writeFile(new URL(`${folder}robots.txt`, root), robots);
}
console.log(`sitemap.xml: ${pages.length} pages at ${SITE.url}`);

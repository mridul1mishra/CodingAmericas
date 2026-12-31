// Writes sitemap.xml and robots.txt. Runs automatically after `npm run build`.
// The page list comes from the build itself, so it always matches the real pages.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { SERVICES } from '../src/app/data/services.ts';
import { SITE } from '../src/app/site.config.ts';

const root = new URL('../', import.meta.url);
const site = new URL('dist/codingamericas/browser/', root);
const datesFile = new URL('scripts/page-dates.json', root);

const { routes } = JSON.parse(
  await readFile(new URL('dist/codingamericas/prerendered-routes.json', root), 'utf8'),
);
const paths = Object.keys(routes).sort();
if (!paths.includes('/')) throw new Error('The home page is missing from the build.');

/** A fingerprint of what the page says: its title, description, text, links, and pictures. */
async function fingerprint(path) {
  const html = await readFile(new URL(`.${path}/index.html`.replace('//', '/'), site), 'utf8');
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0];
  if (!main) throw new Error(`No main content found on ${path}`);
  const content = [
    html.match(/<title>.*?<\/title>/s)?.[0],
    html.match(/<meta name="description"[^>]*>/)?.[0],
    ...[...main.matchAll(/ (?:href|src)="([^"]*)"/g)].map((match) => match[1]),
    main
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim(),
  ].join('\n');
  return createHash('sha256').update(content).digest('hex').slice(0, 16);
}

// A page keeps its date until its content changes. Commit page-dates.json so the dates are kept.
const previous = JSON.parse(await readFile(datesFile, 'utf8').catch(() => '{}'));
const today = new Date().toISOString().slice(0, 10);
const pages = {};
for (const path of paths) {
  const content = await fingerprint(path);
  const unchanged = previous[path]?.content === content;
  pages[path] = { modified: unchanged ? previous[path].modified : today, content };
}
await writeFile(datesFile, `${JSON.stringify(pages, null, 2)}\n`);

// How important each page is within this site, and how often it is likely to change.
const hubs = SERVICES.map((hub) => `/${hub.slug}`);
const spokes = SERVICES.flatMap((hub) => hub.projects.map((spoke) => `/${hub.slug}/${spoke.slug}`));
const guides = SERVICES.flatMap((hub) =>
  hub.projects.flatMap((spoke) =>
    (spoke.guides ?? []).map((guide) => `/${hub.slug}/${spoke.slug}/${guide.slug}`),
  ),
);
function hints(path) {
  if (path === '/') return { changefreq: 'weekly', priority: '1.0' };
  if (hubs.includes(path) || path === '/services')
    return { changefreq: 'monthly', priority: '0.8' };
  if (spokes.includes(path) || guides.includes(path))
    return { changefreq: 'monthly', priority: '0.6' };
  return { changefreq: 'yearly', priority: '0.5' };
}

const entries = paths.map((path) => {
  const { changefreq, priority } = hints(path);
  return `  <url>
    <loc>${new URL(path, SITE.url).href}</loc>
    <lastmod>${pages[path].modified}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
});
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
const robots = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', SITE.url).href}
`;

// "dist" is what gets published. "public" makes the files visible while running `npm start`.
for (const folder of [site, new URL('public/', root)]) {
  await writeFile(new URL('sitemap.xml', folder), sitemap);
  await writeFile(new URL('robots.txt', folder), robots);
}
console.log(`sitemap.xml: ${paths.length} pages at ${SITE.url}`);

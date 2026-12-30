// Runs on Vercel before each page is served, and records the visit. Bots are included.
// Every page of the site depends on this file, so it must never fail. The tracking code is loaded
// separately, in the background: if any of it breaks, the visit is lost but the page still opens.
import { next, waitUntil } from '@vercel/functions';

export const config = {
  runtime: 'nodejs',
  // Every address except the admin page and the files that pages load.
  matcher: [
    '/((?!admin/|api/|_vercel/|images/|fonts/|chunk-|main-|styles-|favicon|apple-touch).*)',
  ],
};

export default function middleware(request) {
  waitUntil(record(request).catch((error) => console.error('Visit not saved:', error)));
  return next();
}

async function record(request) {
  const { shouldRecord, visitFrom } = await import('./server/request.mjs');
  const { connect, saveVisit } = await import('./server/store.mjs');
  const sql = connect();
  if (sql && shouldRecord()) {
    await saveVisit(sql, visitFrom(request, new URL(request.url).pathname));
  }
}

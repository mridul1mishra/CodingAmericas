// Runs on Vercel before each page is served, and records the visit. Bots are included.
// It never blocks or changes the page, even if the database is down.
import { next, waitUntil } from '@vercel/functions';
import { shouldRecord, visitFrom } from './server/request.mjs';
import { connect, saveVisit } from './server/store.mjs';

export const config = {
  runtime: 'nodejs',
  // Every address except the admin page and the files that pages load.
  matcher: [
    '/((?!admin/|api/|_vercel/|images/|fonts/|chunk-|main-|styles-|favicon|apple-touch).*)',
  ],
};

export default function middleware(request) {
  try {
    const sql = connect();
    if (sql && shouldRecord()) {
      const visit = visitFrom(request, new URL(request.url).pathname);
      waitUntil(saveVisit(sql, visit).catch((error) => console.error('Visit not saved:', error)));
    }
  } catch (error) {
    console.error('Visit not saved:', error);
  }
  return next();
}

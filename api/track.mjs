// Records a page opened by clicking a link inside the site. The browser changes those pages
// itself, so middleware.js never sees them. Called by src/app/visit-tracker.ts.
import { shouldRecord, visitFrom } from '../server/request.mjs';
import { connect, saveVisit } from '../server/store.mjs';

export async function POST(request) {
  const done = new Response(null, { status: 204 });
  try {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    const sameSite = origin && URL.canParse(origin) && new URL(origin).host === host;
    const path = (await request.text()).slice(0, 300);
    const sql = connect();
    if (sql && sameSite && path.startsWith('/') && shouldRecord()) {
      await saveVisit(sql, visitFrom(request, path));
    }
  } catch (error) {
    console.error('Visit not saved:', error);
  }
  return done;
}

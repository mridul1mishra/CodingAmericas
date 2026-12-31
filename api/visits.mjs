// The private Site visits page (see vercel.json for the addresses).
// Opening /admin/visit/<passcode> signs this browser in, then shows /admin/visits. The passcode moves
// to a cookie so that it does not stay in the address bar. Valid passcodes are kept, as hashes, in
// the admin_links table: server/create-admin-link.sql makes them.
import { ipAddress } from '@vercel/functions';
import { renderEnquiries, renderLog, renderMessage, renderPage } from '../server/admin-page.mjs';
import { listEnquiries } from '../server/enquiries.mjs';
import {
  connect,
  deleteOld,
  isValidPasscode,
  recentFailedLogins,
  saveFailedLogin,
  totals,
  visitors,
  visits,
} from '../server/store.mjs';

const MAX_FAILED_LOGINS = 10;
const COOKIE = 'visits_admin';
const COOKIE_DAYS = 30;

export function GET(request) {
  return handle(request, connect());
}

/** Separate from GET so the tests can pass in their own database. */
export async function handle(request, sql) {
  if (!sql) {
    return page(503, 'No database yet', 'Add DATABASE_URL (from Neon) in Vercel, then redeploy.');
  }
  const url = new URL(request.url);
  const passcode = passcodeFrom(url);
  try {
    if (passcode !== null) return await signIn(request, passcode, sql);
    const saved = cookieFrom(request);
    if (!saved || !(await isValidPasscode(sql, saved))) {
      return page(403, 'Private page', 'Open your private link to see this page.');
    }
    return await showVisits(url.searchParams, sql);
  } catch (error) {
    console.error(error);
    return page(
      500,
      'Something went wrong',
      'The database could not be reached. Check DATABASE_URL and the Vercel logs.',
    );
  }
}

async function signIn(request, passcode, sql) {
  const ip = ipAddress(request) ?? 'unknown';
  // Check for repeated wrong guesses first, so even a right guess is refused while locked out.
  if ((await recentFailedLogins(sql, ip)) >= MAX_FAILED_LOGINS) {
    return page(429, 'Too many wrong links', 'Wait 15 minutes, then try again.');
  }
  if (!(await isValidPasscode(sql, passcode))) {
    await saveFailedLogin(sql, ip);
    return page(403, 'Private page', 'This link is not right. Check your private link.');
  }
  return html(303, '', {
    location: '/admin/visits',
    'set-cookie':
      `${COOKIE}=${encodeURIComponent(passcode)}; Path=/admin; ` +
      `Max-Age=${COOKIE_DAYS * 86_400}; HttpOnly; Secure; SameSite=Lax`,
  });
}

async function showVisits(params, sql) {
  if (params.get('view') === 'enquiries') {
    return html(200, renderEnquiries(await listEnquiries(sql)));
  }
  const days = lastDays(30);
  const pick = (name, allowed) =>
    allowed.includes(params.get(name)) ? params.get(name) : allowed[0];
  const day = pick('day', days);
  const show = pick('show', ['all', 'human', 'bot', 'suspicious']);
  const view = pick('view', ['visitors', 'visits']);
  const ip = (params.get('ip') ?? '').slice(0, 64);

  if (params.get('format') === 'log') {
    const rows = await visits(sql, day, show, ip, 5000);
    return new Response(renderLog(rows), {
      headers: {
        ...PRIVATE,
        'content-type': 'text/plain; charset=utf-8',
        'content-disposition': 'attachment; filename="log.txt"',
      },
    });
  }

  await deleteOld(sql);
  const limit = 500;
  const [dayTotals, rows] = await Promise.all([
    totals(sql, day),
    view === 'visitors' ? visitors(sql, day, show, ip) : visits(sql, day, show, ip, limit),
  ]);
  return html(200, renderPage({ day, days, show, view, ip, totals: dayTotals, rows, limit }));
}

const PRIVATE = {
  'cache-control': 'private, no-store',
  'x-robots-tag': 'noindex, nofollow',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
};

function html(status, body, headers = {}) {
  return new Response(body, {
    status,
    headers: {
      ...PRIVATE,
      'content-type': 'text/html; charset=utf-8',
      // No scripts can run on this page, even if a visitor's details contain one.
      'content-security-policy':
        "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      ...headers,
    },
  });
}

const page = (status, title, text, headers) => html(status, renderMessage(title, text), headers);

/** The passcode from /admin/visit/<passcode>, or null when the address has none. */
function passcodeFrom(url) {
  const inPath = url.pathname.match(/^\/admin\/visits?\/([^/]+)\/?$/)?.[1];
  return inPath ?? url.searchParams.get('passcode');
}

function cookieFrom(request) {
  const cookies = (request.headers.get('cookie') ?? '').split(/;\s*/);
  return cookies.find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? '';
}

/** Dates as YYYY-MM-DD in New York time, newest first. */
function lastDays(length) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(
    new Date(),
  );
  const noon = Date.parse(`${today}T12:00:00Z`);
  return Array.from({ length }, (_, i) =>
    new Date(noon - i * 86_400_000).toISOString().slice(0, 10),
  );
}

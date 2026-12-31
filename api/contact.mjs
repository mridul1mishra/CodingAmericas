// Receives the form on the Contact page and saves each message in the database.
// They are shown at /admin/visits?view=enquiries.
import { ipAddress } from '@vercel/functions';
import { readEnquiry, recentEnquiries, saveEnquiry } from '../server/enquiries.mjs';
import { connect } from '../server/store.mjs';

const MAX_PER_HOUR = 5;
const EMAIL = 'info@codingamericas.com';

export function POST(request) {
  return handle(request, connect());
}

/** Separate from POST so the tests can pass in their own database. */
export async function handle(request, sql) {
  const reply = (status, message) => answer(request, status, message);
  if (!isSameSite(request)) return reply(403, 'Please use the form on our Contact page.');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'Something was missing. Please try again.');
  }
  const thanks = 'Thank you. We have your message and will reply by email.';
  // People cannot see this box, so only bots fill it in. They are told it worked.
  if (form.get('website')) return reply(200, thanks);

  const { enquiry, problem } = readEnquiry(form);
  if (problem) return reply(400, problem);

  const failed = `Your message could not be sent. Please email ${EMAIL} instead.`;
  if (!sql) return reply(500, failed);
  const ip = ipAddress(request) ?? 'unknown';
  try {
    if ((await recentEnquiries(sql, ip)) >= MAX_PER_HOUR) {
      return reply(429, `You have sent several messages. Please email ${EMAIL} instead.`);
    }
    await saveEnquiry(sql, enquiry, ip);
    return reply(200, thanks);
  } catch (error) {
    console.error('Enquiry not saved:', error);
    return reply(500, failed);
  }
}

/** JSON for the page itself, or plain text if the form was sent before the page finished loading. */
function answer(request, status, message) {
  const headers = { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };
  return request.headers.get('accept')?.includes('application/json')
    ? Response.json({ message }, { status, headers })
    : new Response(message, {
        status,
        headers: { ...headers, 'content-type': 'text/plain; charset=utf-8' },
      });
}

function isSameSite(request) {
  const origin = request.headers.get('origin');
  return URL.canParse(origin) && new URL(origin).host === request.headers.get('host');
}

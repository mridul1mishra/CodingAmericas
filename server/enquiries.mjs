// Checks, saves, and lists the messages sent with the form on the Contact page.
import { run } from './store.mjs';

/** Reads the form. Returns { enquiry } or { problem }, a message the visitor can act on. */
export function readEnquiry(form) {
  const line = (name, length) =>
    text(form.get(name))
      .replace(/[\u0000-\u001f\u007f]+/g, ' ') // eslint-disable-line no-control-regex
      .trim()
      .slice(0, length);
  const enquiry = {
    name: line('name', 100),
    email: line('email', 200),
    budget: line('budget', 60),
    message: text(form.get('message'))
      .replace(/\r\n?/g, '\n')
      .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ') // eslint-disable-line no-control-regex
      .trim()
      .slice(0, 5000),
  };
  if (!enquiry.name) return { problem: 'Enter your name.' };
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(enquiry.email)) {
    return { problem: 'Check your email address, so we can reply.' };
  }
  if (!enquiry.message) return { problem: 'Tell us what you need.' };
  return { enquiry };
}

const text = (value) => (typeof value === 'string' ? value : '');

/** Saves a message, unless the same person sent the same one in the last day. */
export function saveEnquiry(sql, { name, email, budget, message }, ip) {
  return run(
    sql,
    `insert into enquiries (name, email, budget, message, ip)
     select $1::text, $2::text, $3::text, $4::text, $5::text
     where not exists (
       select 1 from enquiries
       where email = $2::text and message = $4::text and at > now() - interval '1 day')`,
    [name, email, budget || null, message, ip],
  );
}

/** How many messages this address has sent in the last hour. */
export async function recentEnquiries(sql, ip) {
  const rows = await run(
    sql,
    `select count(*)::int as count from enquiries
     where ip = $1 and at > now() - interval '1 hour'`,
    [ip],
  );
  return rows[0].count;
}

/** Newest first. */
export function listEnquiries(sql) {
  return run(
    sql,
    'select at, name, email, budget, message from enquiries order by at desc, id desc limit 200',
  );
}

// Builds the HTML and the log file for the Site visits page.

const TIME = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  dateStyle: 'medium',
  timeStyle: 'medium',
});
const KINDS = { human: 'Human', bot: 'Bot', suspicious: 'Suspicious' };

/** Visitors control their own browser name and page address, so everything shown is escaped. */
export function escapeHtml(value) {
  return String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}

export function formatTime(value) {
  return TIME.format(new Date(value));
}

const place = (row) => [row.city, row.country].filter(Boolean).join(', ') || 'Unknown';

export function renderPage({ day, days, show, view, ip, totals, rows, limit }) {
  const h = escapeHtml;
  const link = (changes) =>
    h(`/admin/visits?${new URLSearchParams({ day, show, view, ip, ...changes })}`);
  const options = (list, current) =>
    list
      .map(
        ([value, label]) =>
          `<option value="${h(value)}"${value === current ? ' selected' : ''}>${h(label)}</option>`,
      )
      .join('');

  const summary = Object.entries(KINDS)
    .map(([kind, label]) => {
      const visits = totals.reduce((sum, t) => sum + (t.kind === kind ? (t.visits ?? 0) : 0), 0);
      const ips = totals.find((t) => t.kind === kind && t.ips !== null)?.ips ?? 0;
      return `<span class="total ${kind}"><b>${label}</b>: ${count(visits, 'visit')} from ${count(ips, 'IP')}</span>`;
    })
    .join('');
  const bots = totals
    .filter((t) => t.kind === 'bot' && t.bot)
    .sort((a, b) => b.visits - a.visits)
    .map((t) => `${h(t.bot)} (${t.visits})`)
    .join(', ');

  const byIp = view === 'visitors';
  const body = rows
    .map(
      (row) => `<tr>
<td><span class="tag ${h(row.kind)}">${h(KINDS[row.kind])}</span>${row.bot ? `<small>${h(row.bot)}</small>` : ''}</td>
<td><a href="${link({ ip: row.ip, view: 'visits', show: 'all' })}">${h(row.ip)}</a></td>
<td>${h(place(row))}</td>
${byIp ? `<td>${row.visits}</td><td>${pages(row)}</td>` : ''}
<td class="path">${h(row.path)}</td>
<td>${h(formatTime(row.at))}</td>
<td class="agent">${h(row.user_agent) || '(none)'}</td>
</tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Site visits</title>
<style>
body { margin: 1.5rem; color: #1a1a1a; font: 16px/1.5 'Segoe UI', system-ui, sans-serif; background: #f7f7f7; }
h1 { margin: 0 0 1.25rem; }
form { display: flex; flex-wrap: wrap; gap: .5rem 1rem; align-items: center; margin-bottom: 1rem; }
select, button { font: inherit; }
a { color: #0b3fc4; }
.total { display: inline-block; margin: 0 .75rem .75rem 0; padding: .6rem 1.1rem; border-radius: 8px; }
.human { color: #0f5132; background: #d1e7dd; }
.bot { color: #41464b; background: #e2e3e5; }
.suspicious { color: #842029; background: #f8d7da; }
.note { color: #5c5c5c; font-size: .875rem; }
.scroll { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: .6rem .75rem; text-align: left; vertical-align: top; border-bottom: 1px solid #ddd; }
td { white-space: nowrap; }
.path, .agent, details { white-space: normal; overflow-wrap: anywhere; }
.path { min-width: 12rem; }
.agent { min-width: 18rem; font-size: .8125rem; }
.tag { padding: .15rem .7rem; border-radius: 99px; font-size: .875rem; }
small { display: block; margin-top: .25rem; color: #5c5c5c; }
details ul { min-width: 14rem; margin: .5rem 0 0; padding-left: 1rem; }
summary { cursor: pointer; }
</style>
</head>
<body>
<h1>Site visits</h1>
<p><a href="/admin/visits?view=enquiries">See enquiries from the contact form</a></p>
<form action="/admin/visits">
<label>Day (New York time) <select name="day">${options(
    days.map((d) => [d, d]),
    day,
  )}</select></label>
<label>Show <select name="show">${options(
    [
      ['all', 'Everyone'],
      ['human', 'Humans'],
      ['bot', 'Bots'],
      ['suspicious', 'Suspicious'],
    ],
    show,
  )}</select></label>
<label>View <select name="view">${options(
    [
      ['visitors', 'Visitors (by IP)'],
      ['visits', 'Every visit'],
    ],
    view,
  )}</select></label>
${ip ? `<input type="hidden" name="ip" value="${h(ip)}">` : ''}
<button>Show</button>
<a href="${link({ format: 'log' })}">Download as log.txt</a>
</form>
<div>${summary}</div>
${bots ? `<p>Bots: ${bots}</p>` : ''}
<p class="note">Labels are a best guess from the browser's user agent. Bots can pretend to be browsers, so "Human" means "no sign of a bot". Records are deleted after about 30 days.</p>
${ip ? `<p>Showing only <b>${h(ip)}</b>. <a href="${link({ ip: '', view: 'visitors' })}">Show all visitors</a></p>` : ''}
${
  rows.length
    ? `<div class="scroll"><table>
<thead><tr><th>Type</th><th>IP</th><th>Location</th>${byIp ? '<th>Visits</th><th>Pages</th>' : ''}<th>${byIp ? 'Last page' : 'Page'}</th><th>${byIp ? 'Last seen' : 'Time'} (New York)</th><th>User agent</th></tr></thead>
<tbody>${body}</tbody></table></div>
${rows.length >= limit ? `<p class="note">Only the first ${limit} rows are shown.</p>` : ''}`
    : '<p>No visits recorded for this choice.</p>'
}
</body>
</html>`;

  function pages(row) {
    const items = row.pages.map((page) => `<li>${h(page)}</li>`).join('');
    return `<details><summary>${row.page_count}</summary><ul>${items}</ul></details>`;
  }
}

const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function renderLog(rows) {
  return rows
    .map((row) =>
      [
        new Date(row.at).toISOString(),
        row.bot ? `${row.kind} (${row.bot})` : row.kind,
        row.ip,
        place(row),
        row.path,
        row.user_agent,
      ].join('\t'),
    )
    .join('\n');
}

/** The messages sent with the form on the Contact page. */
export function renderEnquiries(rows) {
  const h = escapeHtml;
  const items = rows
    .map(
      (row) => `<article>
<h2>${h(row.name)}</h2>
<p><a href="mailto:${h(encodeURIComponent(row.email))}">${h(row.email)}</a><br>
${h(formatTime(row.at))} (New York) &middot; Budget: ${h(row.budget || 'Not given')}</p>
<p class="message">${h(row.message)}</p>
</article>`,
    )
    .join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Enquiries</title>
<style>
body { max-width: 48rem; margin: 1.5rem; color: #1a1a1a; font: 16px/1.5 'Segoe UI', system-ui, sans-serif; background: #f7f7f7; }
a { color: #0b3fc4; }
article { margin: 1rem 0; padding: 1rem 1.25rem; background: #fff; border: 1px solid #ddd; border-radius: 8px; overflow-wrap: anywhere; }
h2 { margin: 0; font-size: 1.125rem; }
.message { margin-bottom: 0; white-space: pre-wrap; }
</style>
</head>
<body>
<h1>Enquiries</h1>
<p><a href="/admin/visits">Back to site visits</a></p>
${items || '<p>No messages yet.</p>'}
</body>
</html>`;
}

/** Shown instead of the table when something still needs setting up. */
export function renderMessage(title, text) {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<body style="font:16px/1.5 system-ui;margin:2rem"><h1>${escapeHtml(title)}</h1><p>${escapeHtml(text)}</p></body></html>`;
}

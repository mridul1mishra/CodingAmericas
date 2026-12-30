import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { handle } from '../api/visits.mjs';
import { classify } from './classify.mjs';

const CHROME =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36';

test('tells people, bots, and attackers apart', () => {
  const cases = [
    [CHROME, '/finance', 'human', null],
    [`${CHROME} (compatible; meta-webindexer/1.1)`, '/', 'bot', 'Meta (Facebook)'],
    ['Mozilla/5.0 (compatible; GPTBot/1.4; +https://openai.com/gptbot)', '/', 'bot', 'OpenAI'],
    ['Mozilla/5.0 (compatible; Googlebot/2.1)', '/robots.txt', 'bot', 'Googlebot'],
    ['Mozilla/5.0 (compatible; bingbot/2.0)', '/sitemap.xml', 'bot', 'Bing'],
    ['curl/8.0', '/', 'bot', 'Other bot'],
    [CHROME, '/.env', 'suspicious', null],
    [CHROME, '/%2eenv', 'suspicious', null],
    [CHROME, '/wp-login.php', 'suspicious', null],
    ['', '/', 'suspicious', null],
    [CHROME, '/%E0%A4%A', 'human', null],
  ];
  for (const [agent, path, kind, bot] of cases) {
    assert.deepEqual(classify(agent, path), { kind, bot }, `${agent} ${path}`);
  }
});

const PASSCODE = 'b7c1f0a2-0000-4000-8000-123456789abc';

/** A stand-in database that knows one private link and remembers what it was asked. */
function fakeDatabase() {
  const hash = createHash('sha256').update(PASSCODE).digest('hex');
  const asked = [];
  const query = async (text, values) => {
    asked.push(text);
    if (text.includes('admin_links')) return values[0] === hash ? [{}] : [];
    return text.includes('failed_logins') ? [{ count: 0 }] : [];
  };
  return { query, asked };
}
const open = (path, sql, headers = {}) =>
  handle(new Request(`https://example.test${path}`, { headers }), sql);

test('shows nothing without a private link', async () => {
  const sql = fakeDatabase();
  const attempts = [
    ['/admin/visits'],
    ['/admin/visit/wrong'],
    ['/admin/visits?passcode='],
    ['/admin/visits', { cookie: 'visits_admin=' }],
    ['/admin/visits', { cookie: 'visits_admin=wrong' }],
  ];
  for (const [path, headers] of attempts) {
    const response = await open(path, sql, headers);
    assert.equal(response.status, 403, path);
    assert.equal(response.headers.get('set-cookie'), null);
  }
  assert.ok(!sql.asked.some((text) => /from visits/.test(text)), 'visits must not be read');
});

test('a private link signs the browser in and leaves the address bar', async () => {
  for (const path of [
    `/admin/visit/${PASSCODE}`,
    `/admin/visits/${PASSCODE}`,
    `/api/visits?passcode=${PASSCODE}`,
  ]) {
    const response = await open(path, fakeDatabase());
    assert.equal(response.status, 303);
    assert.equal(response.headers.get('location'), '/admin/visits');
    const cookie = response.headers.get('set-cookie');
    assert.match(cookie, /HttpOnly; Secure/);
    const next = await open('/admin/visits', fakeDatabase(), {
      cookie: `a=b; ${cookie.split(';')[0]}`,
    });
    assert.equal(next.status, 200);
  }
});

test('pages still open when a visit cannot be saved', async () => {
  const before = process.env.DATABASE_URL;
  process.env.DATABASE_URL = 'not a database address';
  try {
    const { default: middleware } = await import('../middleware.js');
    const response = middleware(new Request('https://example.test/finance'));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-middleware-next'), '1');
  } finally {
    if (before === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = before;
  }
});

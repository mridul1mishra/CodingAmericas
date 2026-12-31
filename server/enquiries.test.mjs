import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handle } from '../api/contact.mjs';
import { renderEnquiries } from './admin-page.mjs';

const GOOD = { name: 'Ana Diaz', email: 'ana@example.com', message: 'Hello\nthere', budget: '' };

/** A stand-in database that remembers what was saved. */
function fakeDatabase(count = 0) {
  const saved = [];
  const query = async (text, values) => {
    if (text.includes('insert into enquiries')) saved.push(values);
    return [{ count }];
  };
  return { query, saved };
}
function send(fields, sql, headers = {}) {
  const request = new Request('https://example.test/api/contact', {
    method: 'POST',
    body: new URLSearchParams(fields),
    headers: {
      accept: 'application/json',
      host: 'example.test',
      origin: 'https://example.test',
      ...headers,
    },
  });
  return handle(request, sql);
}
const broken = {
  query: async () => {
    throw new Error('down');
  },
};

test('saves a message', async () => {
  const sql = fakeDatabase();
  const response = await send(GOOD, sql);
  assert.equal(response.status, 200);
  assert.match((await response.json()).message, /We have your message/);
  assert.equal(sql.saved.length, 1);
});

test('tells the visitor when a message could not be saved', async (t) => {
  t.mock.method(console, 'error', () => {});
  assert.equal((await send(GOOD, broken)).status, 500);
  assert.equal((await send(GOOD, null)).status, 500);
});

test('refuses incomplete, outside, and repeated messages', async () => {
  const sql = fakeDatabase();
  for (const change of [
    { name: ' ' },
    { email: 'ana' },
    { email: 'a@b.co,c@d.co' },
    { message: '' },
  ])
    assert.equal((await send({ ...GOOD, ...change }, sql)).status, 400, JSON.stringify(change));
  assert.equal((await send(GOOD, sql, { origin: 'https://evil.test' })).status, 403);
  assert.equal(sql.saved.length, 0);
  assert.equal((await send(GOOD, fakeDatabase(5))).status, 429);
});

test('ignores bots that fill in the hidden box', async () => {
  const sql = fakeDatabase();
  assert.equal((await send({ ...GOOD, website: 'spam' }, sql)).status, 200);
  assert.equal(sql.saved.length, 0);
});

test('shows messages without running code inside them', () => {
  const row = { ...GOOD, at: '2026-12-30', message: '<script>x</script>', name: '<img src=x>' };
  const html = renderEnquiries([row]);
  assert.ok(!/<script|<img/.test(html));
  assert.match(html, /ana@example\.com/);
});

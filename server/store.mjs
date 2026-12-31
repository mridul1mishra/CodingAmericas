// Saves visits in the Neon database and reads them back.
import { createHash } from 'node:crypto';
import { neon } from '@neondatabase/serverless';
import { classify } from './classify.mjs';

const KEEP_DAYS = 30;
const DAY = `at >= $1::date::timestamp at time zone 'America/New_York'
  and at < ($1::date + 1)::timestamp at time zone 'America/New_York'
  and ($2 = 'all' or kind = $2)
  and ($3 = '' or ip = $3)`;

/** The database, or null when DATABASE_URL has not been set. */
export function connect() {
  return process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;
}

export async function createTables(sql) {
  await sql.query(`create table if not exists visits (
    id bigint generated always as identity primary key,
    at timestamptz not null default now(),
    ip text not null, city text, country text,
    path text not null, user_agent text not null,
    kind text not null, bot text)`);
  await sql.query('create index if not exists visits_at on visits (at)');
  await sql.query(`create table if not exists failed_logins (
    at timestamptz not null default now(), ip text not null)`);
  await sql.query(`create table if not exists admin_links (
    id bigint generated always as identity primary key,
    name text not null, passcode_hash text not null unique, link text,
    created_at timestamptz not null default now())`);
  await sql.query(`create table if not exists enquiries (
    id bigint generated always as identity primary key,
    at timestamptz not null default now(),
    name text not null, email text not null, budget text,
    message text not null, ip text)`);
}

/** Runs a query, creating the tables first if this is a new database. */
export async function run(sql, text, values = []) {
  try {
    return await sql.query(text, values);
  } catch (error) {
    if (error.code !== '42P01') throw error; // 42P01: the table does not exist
    // Two first visits can both try to create the tables. The loser can ignore the clash.
    await createTables(sql).catch(() => {});
    return sql.query(text, values);
  }
}

export async function saveVisit(sql, { ip, city, country, path, userAgent }) {
  const { kind, bot } = classify(userAgent, path);
  await run(
    sql,
    `insert into visits (ip, city, country, path, user_agent, kind, bot)
     values ($1, $2, $3, $4, $5, $6, $7)`,
    [
      clean(ip, 64) || 'unknown',
      clean(city, 100) || null,
      clean(country, 8) || null,
      clean(path, 300),
      clean(userAgent, 400),
      kind,
      bot,
    ],
  );
  // Clear old records now and then, so none are kept much longer than the limit.
  if (Math.random() < 0.02) await deleteOld(sql);
}

export async function deleteOld(sql) {
  await run(sql, `delete from visits where at < now() - interval '${KEEP_DAYS} days'`);
  await run(sql, `delete from failed_logins where at < now() - interval '1 day'`);
  // Messages are kept, but not the address they were sent from.
  await run(
    sql,
    `update enquiries set ip = null
     where ip is not null and at < now() - interval '${KEEP_DAYS} days'`,
  );
}

/** Totals for one day, for each kind and bot name. */
export function totals(sql, day) {
  return run(
    sql,
    `select kind, bot, count(*)::int as visits, null::int as ips from visits
       where ${DAY} group by kind, bot
     union all
     select kind, null, null, count(distinct ip)::int from visits where ${DAY} group by kind`,
    [day, 'all', ''],
  );
}

/** One row per IP address, busiest first. */
export function visitors(sql, day, kind, ip) {
  return run(
    sql,
    `select ip, kind, bot, count(*)::int as visits, max(at) as at,
       (array_agg(distinct path))[1:200] as pages, count(distinct path)::int as page_count,
       (array_agg(path order by at desc, id desc))[1] as path,
       (array_agg(user_agent order by at desc, id desc))[1] as user_agent,
       (array_agg(city order by at desc, id desc))[1] as city,
       (array_agg(country order by at desc, id desc))[1] as country
     from visits where ${DAY}
     group by ip, kind, bot order by visits desc, at desc limit 500`,
    [day, kind, ip],
  );
}

/** One row per visit, newest first. */
export function visits(sql, day, kind, ip, limit) {
  return run(
    sql,
    `select at, ip, kind, bot, city, country, path, user_agent from visits
     where ${DAY} order by at desc, id desc limit ${Number(limit)}`,
    [day, kind, ip],
  );
}

/** True if this passcode belongs to a private link. See create-admin-link.sql. */
export async function isValidPasscode(sql, passcode) {
  const hash = createHash('sha256').update(passcode).digest('hex');
  const rows = await run(sql, 'select 1 from admin_links where passcode_hash = $1', [hash]);
  return rows.length > 0;
}

export async function recentFailedLogins(sql, ip) {
  const rows = await run(
    sql,
    `select count(*)::int as count from failed_logins
     where ip = $1 and at > now() - interval '15 minutes'`,
    [ip],
  );
  return rows[0].count;
}

export function saveFailedLogin(sql, ip) {
  return run(sql, 'insert into failed_logins (ip) values ($1)', [ip]);
}

/** Drops control characters (a line break could fake a log entry) and limits the length. */
function clean(value, length) {
  // eslint-disable-next-line no-control-regex
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .slice(0, length);
}

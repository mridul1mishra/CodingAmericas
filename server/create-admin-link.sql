-- Makes a new private link to the Site visits page.
-- Run this once in Neon's SQL Editor, then open the link it shows.

create table if not exists admin_links (
  id bigint generated always as identity primary key,
  name text not null,
  passcode_hash text not null unique,
  link text,
  created_at timestamptz not null default now()
);
-- Adds the link column if the table was made before links were saved.
alter table admin_links add column if not exists link text;

with new_link as (
  select gen_random_uuid()::text as passcode
)
insert into admin_links (name, passcode_hash, link)
select
  'My link',
  encode(sha256(convert_to(passcode, 'UTF8')), 'hex'),
  'https://www.codingamericas.com/admin/visit/' || passcode
from new_link
returning link;

-- Lost your link? Run:    select id, name, link, created_at from admin_links;
-- To cancel a link, run:  delete from admin_links where id = 1;

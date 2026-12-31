# CodingAmericas website

Angular site with home, services, industry, app, guide, about, contact, and privacy pages.

## Run it

Needs Node.js 22.22.3 or later in version 22, 24.15 or later in version 24, or 26 and up.

    npm install
    npm start

Then open http://localhost:4200.

## Where to change things

- Business name, tagline, email, web address: `src/app/site.config.ts`
- Header menu: `src/app/data/menu.ts`
- Logo: the `.brand` link in `src/app/app.html`
- Industries and projects: `src/app/data/services.ts` (each `slug` is part of the page address, such as `/finance/client-onboarding`, and `seo` holds its search title, description, and keywords)
- Colors and fonts: `src/styles.scss`

## Site visits page

Open `/admin/visit/<passcode>` to see who visited the live site. That signs your browser in for
30 days, after which the address is `/admin/visits`.

It needs one setting in Vercel, under Settings > Environment Variables, for Production. Never put
it in a file here.

- `DATABASE_URL`: the pooled connection string from Neon

To make a private link, run `server/create-admin-link.sql` in Neon's SQL Editor. To see it again, run
`select id, name, link, created_at from admin_links;` there. Deleting a row from
the `admin_links` table cancels that link and signs out every browser that used it.

`middleware.js` records each page request, and `api/track.mjs` records pages opened by clicking
links. Records are deleted after about 30 days. Nothing is recorded on localhost.
Run `npm run test:admin` to test it.

## Test and publish

    npm test
    npm run build

`npm run build` also updates `sitemap.xml` and `robots.txt`.
Pages get a new date in the sitemap only when their content changes. Run the build before you
commit, and include `scripts/page-dates.json`, which remembers those dates.

The build writes every page as ready-made HTML, which helps search engines read it.
Upload the contents of `dist/codingamericas/browser` to any static host, and set the host
to serve `index.csr.html` for unknown addresses.

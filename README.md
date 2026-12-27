# CodingAmericas website

Angular site with home, services, industry, app, and contact pages.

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

## Test and publish

    npm test
    npm run build

`npm run build` also updates `sitemap.xml` and `robots.txt`.
Pages get a new date in the sitemap only when their content changes. Run the build before you
commit, and include `scripts/page-dates.json`, which remembers those dates.

The build writes every page as ready-made HTML, which helps search engines read it.
Upload the contents of `dist/codingamericas/browser` to any static host, and set the host
to serve `index.csr.html` for unknown addresses.

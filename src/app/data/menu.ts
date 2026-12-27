import { MAIN_SERVICES, OTHER_SERVICES } from './services';

/**
 * The header menu. Each main industry links to its hub page, then its apps.
 * "Other" lists the remaining industries, which link to their own pages.
 */
export const MENU = [
  ...MAIN_SERVICES.map(({ slug, name, projects }) => ({
    name,
    links: [
      { name: `All ${name.toLowerCase()} apps`, path: `/${slug}` },
      ...projects.map((app) => ({ name: app.name, path: `/${slug}/${app.slug}` })),
    ],
  })),
  { name: 'Other', links: OTHER_SERVICES.map(({ slug, name }) => ({ name, path: `/${slug}` })) },
];

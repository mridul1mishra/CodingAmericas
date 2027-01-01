import { INDUSTRIES, TECHNOLOGY } from './services';

/** The header menu: what we do, who we do it for, and who we are. */
export const MENU = [
  {
    name: 'Services',
    links: [
      ...TECHNOLOGY.projects.map(({ name, slug }) => ({
        name,
        path: `/${TECHNOLOGY.slug}/${slug}`,
      })),
      { name: 'Technology we use', path: `/${TECHNOLOGY.slug}` },
    ],
  },
  {
    name: 'Industries',
    links: INDUSTRIES.map(({ slug, name }) => ({ name, path: `/${slug}` })),
  },
  {
    name: 'About',
    links: [
      { name: 'About us', path: '/about' },
      { name: 'How we work', path: '/about/how-we-work' },
    ],
  },
];

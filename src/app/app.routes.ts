import { Routes } from '@angular/router';
import { Guide, Project, SERVICES, Service } from './data/services';

const pageSeo = ({ seo }: Service | Project | Guide) => ({
  description: seo.description,
  keywords: seo.keywords.join(', '),
});

/** A page for each industry (/finance), project (/finance/client-onboarding), and guide below it. */
const servicePages: Routes = SERVICES.flatMap((service) => [
  {
    path: service.slug,
    title: service.seo.title,
    data: { service, ...pageSeo(service) },
    loadComponent: () => import('./pages/industry/industry').then((m) => m.Industry),
  },
  ...service.projects.flatMap((project) => [
    {
      path: `${service.slug}/${project.slug}`,
      title: project.seo.title,
      data: { service, project, ...pageSeo(project) },
      loadComponent: () => import('./pages/project/project').then((m) => m.ProjectPage),
    },
    ...(project.guides ?? []).map((guide) => ({
      path: `${service.slug}/${project.slug}/${guide.slug}`,
      title: guide.seo.title,
      data: { service, project, guide, ...pageSeo(guide) },
      loadComponent: () => import('./pages/guide/guide').then((m) => m.GuidePage),
    })),
  ]),
]);

export const routes: Routes = [
  {
    path: '',
    title: 'Custom software for US businesses',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'services',
    title: 'Software services and industries',
    data: {
      description:
        'Web, mobile, and .NET development, system integration, and custom apps for retail, finance, marketing, cleaning, and clinics in the US.',
    },
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
  },
  {
    path: 'about/how-we-work',
    title: 'Our software development process',
    data: {
      description:
        'How we build custom software in seven steps: understand, plan, design, build, test, launch, and support. See what you get and what we need from you.',
    },
    loadComponent: () => import('./pages/process/process').then((m) => m.Process),
  },
  {
    path: 'about',
    title: 'About us, part of Celer Systems',
    data: {
      description:
        'CodingAmericas builds custom software for US businesses. We are part of Celer Systems, headquartered in Folsom, California.',
    },
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'contact',
    title: 'Contact us about your software',
    data: {
      description:
        'Tell us what your business needs. Send CodingAmericas a message about your custom software project, and we will reply by email.',
    },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'privacy',
    title: 'Privacy policy',
    data: {
      description:
        'What CodingAmericas collects when you visit this site or contact us, how long we keep it, and how to ask us to delete it.',
    },
    loadComponent: () => import('./pages/privacy/privacy').then((m) => m.Privacy),
  },
  ...servicePages,
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];

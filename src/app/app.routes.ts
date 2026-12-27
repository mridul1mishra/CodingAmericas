import { Routes } from '@angular/router';
import { Project, SERVICES, Service } from './data/services';

const pageSeo = ({ seo }: Service | Project) => ({
  description: seo.description,
  keywords: seo.keywords.join(', '),
});

/** A page for each industry (/finance) and each project (/finance/client-onboarding). */
const servicePages: Routes = SERVICES.flatMap((service) => [
  {
    path: service.slug,
    title: service.seo.title,
    data: { service, ...pageSeo(service) },
    loadComponent: () => import('./pages/industry/industry').then((m) => m.Industry),
  },
  ...service.projects.map((project) => ({
    path: `${service.slug}/${project.slug}`,
    title: project.seo.title,
    data: { service, project, ...pageSeo(project) },
    loadComponent: () => import('./pages/project/project').then((m) => m.ProjectPage),
  })),
]);

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  {
    path: 'services',
    title: 'Services',
    data: {
      description: 'Every app we build for retail, marketing, cleaning, clinics, and finance.',
    },
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
  },
  {
    path: 'contact',
    title: 'Contact',
    data: { description: 'Tell us what you want to build.' },
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  ...servicePages,
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];

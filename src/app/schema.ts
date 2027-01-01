import { Guide, Project, Service } from './data/services';
import { SITE } from './site.config';

export interface PageInfo {
  path: string;
  title: string;
  description: string;
  service?: Service;
  project?: Project;
  guide?: Guide;
}

const absolute = (path: string) => new URL(path, SITE.url).href;
const serviceId = (path: string) => ({ '@id': `${absolute(path)}#service` });
const BUSINESS_ID = { '@id': `${absolute('/')}#business` };

/** Builds the schema.org data that tells search engines how the pages relate. */
export function buildSchema({
  path,
  title,
  description,
  service,
  project,
  guide,
}: PageInfo): object {
  const url = absolute(path);
  const trail = [{ name: 'Home', path: '/' }];
  if (service) trail.push({ name: service.name, path: `/${service.slug}` });
  if (service && project)
    trail.push({ name: project.name, path: `/${service.slug}/${project.slug}` });
  if (guide) trail.push({ name: guide.name, path });
  if (path.startsWith('/about/')) trail.push({ name: 'About', path: '/about' });
  if (!service && path !== '/') trail.push({ name: title, path });

  const graph: object[] = [
    {
      '@type': 'Organization',
      ...BUSINESS_ID,
      name: SITE.name,
      url: absolute('/'),
      email: SITE.email,
      logo: absolute('/apple-touch-icon.png'),
    },
  ];

  // Tells Google which name to show for the site in its results.
  if (path === '/') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${url}#website`,
      url,
      name: SITE.name,
      publisher: BUSINESS_ID,
    });
  }

  if (trail.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: trail.map((page, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: page.name,
        item: absolute(page.path),
      })),
    });
  }

  if (service && project && guide) {
    // A guide is part of its app page, and is about the app.
    const appPath = `/${service.slug}/${project.slug}`;
    graph.push({
      '@type': 'WebPage',
      '@id': url,
      url,
      name: title,
      description,
      breadcrumb: { '@id': `${url}#breadcrumb` },
      about: serviceId(appPath),
      isPartOf: { '@id': absolute(appPath) },
    });
  } else if (service) {
    const hubPath = `/${service.slug}`;
    const spokePath = (spoke: Project) => `${hubPath}/${spoke.slug}`;
    graph.push(
      {
        // The hub collects its spokes; each spoke is part of its hub.
        '@type': project ? 'WebPage' : 'CollectionPage',
        '@id': url,
        url,
        name: title,
        description,
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: serviceId(path),
        ...(project
          ? {
              isPartOf: { '@id': absolute(hubPath) },
              ...(project.guides && {
                hasPart: project.guides.map(({ slug }) => ({ '@id': `${url}/${slug}` })),
              }),
            }
          : { hasPart: service.projects.map((spoke) => ({ '@id': absolute(spokePath(spoke)) })) }),
      },
      {
        '@type': 'Service',
        ...serviceId(path),
        name: title,
        serviceType: project ? project.name : 'Custom app development',
        description,
        url,
        provider: BUSINESS_ID,
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', audienceType: service.audience },
        ...(project
          ? {
              isRelatedTo: [
                hubPath,
                ...service.projects.filter((p) => p !== project).map(spokePath),
              ].map(serviceId),
            }
          : {
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: service.headings?.projects ?? `${service.name} apps`,
                itemListElement: service.projects.map((spoke) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    ...serviceId(spokePath(spoke)),
                    name: spoke.seo.title,
                    url: absolute(spokePath(spoke)),
                  },
                })),
              },
            }),
      },
    );
  }

  const questions = (guide ?? project ?? service)?.questions;
  if (questions) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#questions`,
      mainEntity: questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

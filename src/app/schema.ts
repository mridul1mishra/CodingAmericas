import { Project, Service } from './data/services';
import { SITE } from './site.config';

export interface PageInfo {
  path: string;
  title: string;
  description: string;
  service?: Service;
  project?: Project;
}

const absolute = (path: string) => new URL(path, SITE.url).href;
const serviceId = (path: string) => ({ '@id': `${absolute(path)}#service` });
const BUSINESS_ID = { '@id': `${absolute('/')}#business` };

/** Builds the schema.org data that tells search engines how the pages relate. */
export function buildSchema({ path, title, description, service, project }: PageInfo): object {
  const url = absolute(path);
  const trail = [{ name: 'Home', path: '/' }];
  if (service) trail.push({ name: service.name, path: `/${service.slug}` });
  if (project) trail.push({ name: project.name, path });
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

  if (service) {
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
          ? { isPartOf: { '@id': absolute(hubPath) } }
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
                name: `${service.name} apps`,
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

  if (service && !project) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#questions`,
      mainEntity: service.questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

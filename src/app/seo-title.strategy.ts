import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { buildSchema } from './schema';
import { SITE } from './site.config';

/** Sets the title, description, keywords, canonical address, and schema for search engines. */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const title = pageTitle ? `${pageTitle} | ${SITE.name}` : `${SITE.name}: ${SITE.tagline}`;

    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'] ?? SITE.description;

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });

    const keywords: string | undefined = route.data['keywords'];
    if (keywords) this.meta.updateTag({ name: 'keywords', content: keywords });
    else this.meta.removeTag("name='keywords'");

    const known = route.routeConfig?.path !== '**';
    const path = `/${route.url.join('/')}`;
    this.setHeadElement('link', 'canonical', known, (link) => {
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', new URL(path, SITE.url).href);
    });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: new URL(path, SITE.url).href });

    this.setHeadElement('script', 'schema', known, (script) => {
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(
        buildSchema({
          path,
          title: pageTitle ?? SITE.name,
          description,
          service: route.data['service'],
          project: route.data['project'],
          guide: route.data['guide'],
        }),
      );
    });
  }

  /** Adds or updates one element in the page head, or removes it when it does not apply. */
  private setHeadElement(
    tag: string,
    id: string,
    show: boolean,
    update: (element: HTMLElement) => void,
  ): void {
    let element = this.document.getElementById(id);
    if (!show) {
      element?.remove();
      return;
    }
    if (!element) {
      element = this.document.createElement(tag);
      element.id = id;
      this.document.head.appendChild(element);
    }
    update(element);
  }
}

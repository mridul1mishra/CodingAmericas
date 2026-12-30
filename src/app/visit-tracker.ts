import { DOCUMENT, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, skip } from 'rxjs';
import { SITE } from './site.config';

/**
 * Reports pages opened by clicking links inside the site, for the Site visits page.
 * The first page is skipped because middleware.js already records it.
 */
export function trackPageChanges(): void {
  const window = inject(DOCUMENT).defaultView;
  // Does nothing on localhost, in tests, or while the pages are being built.
  if (window?.location?.host !== new URL(SITE.url).host) return;

  inject(Router)
    .events.pipe(
      filter((event) => event instanceof NavigationEnd),
      skip(1),
    )
    .subscribe((event) => {
      const path = event.urlAfterRedirects.split(/[?#]/)[0];
      window.navigator.sendBeacon?.('/api/track', path);
    });
}

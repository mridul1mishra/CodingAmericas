import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { appConfig } from './app.config';
import { SERVICES, Service } from './data/services';
import { SITE } from './site.config';

/** The guides below one hub's apps, with their addresses. */
const guidePages = (hub: Service) =>
  hub.projects.flatMap((app) =>
    (app.guides ?? []).map((guide) => ({
      ...guide,
      appPath: `/${hub.slug}/${app.slug}`,
      path: `/${hub.slug}/${app.slug}/${guide.slug}`,
    })),
  );

describe('site', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: appConfig.providers }));

  it('shows the logo and opens one dropdown at a time', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const header: HTMLElement = fixture.nativeElement.querySelector('header');
    expect(header.querySelector('.brand')?.getAttribute('aria-label')).toBe(`${SITE.name} home`);

    const buttons = [...header.querySelectorAll('button')];
    expect(buttons.map((b) => b.textContent?.trim())).toEqual([
      'Retail',
      'Finance',
      'Marketing',
      'Other',
    ]);
    buttons[0].click();
    buttons[1].click();
    await fixture.whenStable();
    expect(buttons.map((b) => b.getAttribute('aria-expanded'))).toEqual([
      'false',
      'true',
      'false',
      'false',
    ]);
  });

  it('gives every industry and project its own address and title', async () => {
    const pages = SERVICES.flatMap((hub) => [
      { path: `/${hub.slug}`, summary: hub.summary },
      ...hub.projects.map((app) => ({ path: `/${hub.slug}/${app.slug}`, summary: app.summary })),
      ...guidePages(hub),
    ]);
    expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);

    const harness = await RouterTestingHarness.create();
    for (const page of pages) {
      await harness.navigateByUrl(page.path);
      expect(harness.routeNativeElement?.textContent).toContain(page.summary);
    }

    await harness.navigateByUrl('/finance/client-onboarding');
    expect(TestBed.inject(Title).getTitle()).toBe(
      `Client onboarding software for accountants | ${SITE.name}`,
    );
  });

  it('links every hub to its spokes, and every spoke back to its hub', async () => {
    const harness = await RouterTestingHarness.create();
    const linksOn = async (path: string) => {
      await harness.navigateByUrl(path);
      const links = harness.routeNativeElement!.querySelectorAll('.cards a, .text a');
      return [...links].map((link) => link.getAttribute('href'));
    };
    for (const hub of SERVICES) {
      const hubPath = `/${hub.slug}`;
      const spokes = hub.projects.map((project) => `${hubPath}/${project.slug}`);
      expect(await linksOn(hubPath)).toEqual(expect.arrayContaining(spokes));
      for (const path of spokes) {
        const siblings = spokes.filter((spoke) => spoke !== path);
        const links = await linksOn(path);
        expect(links).toEqual(expect.arrayContaining([hubPath, ...siblings]));
      }
      for (const guide of guidePages(hub)) {
        const useCases = guide.sections.flatMap((section) => section.useCase?.id ?? []);
        expect(new Set(useCases).size).toBe(useCases.length);
        expect(await linksOn(guide.appPath)).toEqual(
          expect.arrayContaining([guide.path, ...useCases.map((id) => `${guide.path}#${id}`)]),
        );
        const links = await linksOn(guide.path);
        expect(links).toContain(guide.appPath);
        expect(links).toContain(guide.next.link);
        const others = guidePages(hub).filter(
          ({ appPath, path }) => appPath === guide.appPath && path !== guide.path,
        );
        expect(links).toEqual(expect.arrayContaining(others.map(({ path }) => path)));
      }
    }
  });

  it('gives every page in the menu and hubs a matching canonical address', async () => {
    const harness = await RouterTestingHarness.create();
    const paths = SERVICES.flatMap((hub) => [
      `/${hub.slug}`,
      ...hub.projects.map((app) => `/${hub.slug}/${app.slug}`),
      ...guidePages(hub).map((guide) => guide.path),
    ]);
    for (const path of ['/services', '/about', '/contact', '/privacy', ...paths]) {
      await harness.navigateByUrl(path);
      const links = document.head.querySelectorAll('link[rel="canonical"]');
      expect([...links].map((link) => link.getAttribute('href'))).toEqual([`${SITE.url}${path}`]);
    }
  });

  it('links hub sections only to that hub’s own apps', () => {
    for (const hub of SERVICES) {
      const apps = hub.projects.map((app) => app.slug);
      const sections = [hub, ...hub.projects, ...guidePages(hub)].flatMap(
        (page) => page.sections ?? [],
      );
      const linked = sections.flatMap((section) => section.points ?? []);
      for (const { app } of linked) if (app) expect(apps).toContain(app);
    }
  });

  it('gives every hub and spoke unique search details of the right length', () => {
    const seo = SERVICES.flatMap((hub) => [
      hub.seo,
      ...[...hub.projects, ...guidePages(hub)].map((p) => p.seo),
    ]);
    for (const values of [
      seo.map((s) => s.title),
      seo.map((s) => s.description),
      seo.flatMap((s) => s.keywords),
    ]) {
      expect(new Set(values).size).toBe(values.length);
    }
    for (const { title, description } of seo) {
      expect(`${title} | ${SITE.name}`.length).toBeLessThanOrEqual(60);
      expect(description.length).toBeGreaterThanOrEqual(110);
      expect(description.length).toBeLessThanOrEqual(155);
    }
  });

  it('shows a breadcrumb that links every page except the current one', async () => {
    const harness = await RouterTestingHarness.create('/finance/client-onboarding');
    const items = [...harness.routeNativeElement!.querySelectorAll('app-breadcrumb li')];
    expect(items.map((li) => li.textContent?.trim())).toEqual([
      'Home',
      'Finance',
      'Client onboarding',
    ]);
    expect(items.map((li) => li.querySelector('a')?.getAttribute('href'))).toEqual([
      '/',
      '/finance',
      undefined,
    ]);
  });

  it('sends the contact form and thanks the visitor', async () => {
    const send = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ message: 'We have it.' }));
    const harness = await RouterTestingHarness.create('/contact');
    const page = harness.routeNativeElement!;
    page.querySelector<HTMLInputElement>('#name')!.value = 'Ana';
    page.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await vi.waitFor(() => expect(page.querySelector('form')).toBeNull());
    expect((send.mock.calls[0][1]?.body as FormData).get('name')).toBe('Ana');
    expect(page.querySelector('[role="status"]')?.textContent?.trim()).toBe('We have it.');
    expect(page.querySelector('h1')?.textContent?.trim()).toBe('Thank you');
    send.mockRestore();
  });

  it('shows the not-found page for unknown addresses', async () => {
    const harness = await RouterTestingHarness.create('/nope');
    expect(harness.routeNativeElement?.textContent).toContain('Page not found');
  });
});

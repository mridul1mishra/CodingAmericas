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
    expect(buttons.map((b) => b.textContent?.trim())).toEqual(['Services', 'Industries', 'About']);
    buttons[0].click();
    buttons[1].click();
    await fixture.whenStable();
    expect(buttons.map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'true', 'false']);
    expect(header.querySelector('a[href="/contact"]')?.textContent).toBe('Contact us');
    const links = [...header.querySelectorAll('.dropdown a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual(
      expect.arrayContaining([
        ...SERVICES.map(({ slug }) => `/${slug}`),
        '/about',
        '/about/how-we-work',
      ]),
    );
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
      const links = harness.routeNativeElement!.querySelectorAll('a:not(app-breadcrumb a)');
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
        expect(links).toContain(hubPath);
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
    for (const path of [
      '/services',
      '/about/how-we-work',
      '/about',
      '/contact',
      '/privacy',
      ...paths,
    ]) {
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

  it('covers the sick call on the example schedule', async () => {
    const harness = await RouterTestingHarness.create('/cleaning/crew-scheduling');
    const board = harness.routeNativeElement!.querySelector('app-shift-board')!;
    const press = (name: string) => {
      [...board.querySelectorAll('button')].find((b) => b.textContent === name)!.click();
      harness.detectChanges();
    };
    expect(board.querySelector('.track')?.textContent).toContain('Luis');
    press('Mark Luis as sick');
    expect(board.querySelector('.open')?.textContent).toContain('Open, 10 PM to 2 AM');
    press('Offer shift');
    expect(board.querySelector('.covered')?.textContent).toContain('Rosa');
  });

  it('settles the example supplier price list', async () => {
    const harness = await RouterTestingHarness.create('/retail');
    const demo = harness.routeNativeElement!.querySelector('app-price-list')!;
    const press = (name: string) => {
      demo.querySelector<HTMLButtonElement>(`button[aria-label="${name}"]`)!.click();
      harness.detectChanges();
    };
    expect(demo.querySelector('.status')?.textContent).toContain('2 of 4 prices need a decision');
    press('Raise Glass vase to $34');
    press('Keep Tea towel at $12');
    expect(demo.querySelector('.status')?.textContent).toContain('1 price changed');
    expect(demo.textContent).toContain('You sell it for $34 and keep 50%');
  });

  it('keeps orders in the example queue until the ERP is back', async () => {
    const harness = await RouterTestingHarness.create('/technology/erp-salesforce-integration');
    const demo = harness.routeNativeElement!.querySelector('app-queue-demo')!;
    const [order, power] = demo.querySelectorAll('button');
    const press = (button: HTMLElement) => {
      button.click();
      harness.detectChanges();
    };
    press(power);
    press(order);
    press(order);
    expect(demo.querySelector('.message')?.textContent).toContain('2 orders are waiting');
    press(power);
    expect(demo.querySelector('.message')?.textContent).toContain('Every order has reached');
    expect(demo.textContent).toContain('Order 2082');
  });

  it('numbers the steps of our process in order', async () => {
    const harness = await RouterTestingHarness.create('/about/how-we-work');
    const numbers = [...harness.routeNativeElement!.querySelectorAll('.number')];
    expect(numbers.map((n) => Number(n.textContent))).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('suggests the right kind of phone app', async () => {
    const harness = await RouterTestingHarness.create('/technology/mobile-app-development');
    const chooser = harness.routeNativeElement!.querySelector('app-chooser')!;
    const boxes = chooser.querySelectorAll('input');
    const answer = () => chooser.querySelector('h3')?.textContent;
    expect(answer()).toBe('You may not need a phone app');
    boxes[1].click();
    harness.detectChanges();
    expect(answer()).toContain('React Native or Flutter');
    boxes[3].click();
    harness.detectChanges();
    expect(answer()).toBe('Native iOS and Android apps');
  });

  it('books a cleaning on the example form', async () => {
    const harness = await RouterTestingHarness.create('/cleaning/online-booking');
    const demo = harness.routeNativeElement!.querySelector('app-booking-demo')!;
    const button = (name: string) =>
      [...demo.querySelectorAll('button')].find((b) => b.textContent?.trim() === name);
    const press = (element?: HTMLElement) => {
      element!.click();
      harness.detectChanges();
    };
    expect(demo.querySelector('.price')?.textContent).toContain('$175 for about 3.5 hours');
    expect(button('Thursday, 2 PM')).toBeUndefined();

    press(button('Thursday, 9 AM'));
    // A deep clean takes longer, so the chosen time no longer fits.
    press(demo.querySelectorAll<HTMLInputElement>('input[name="demo-type"]')[1]);
    expect(button('Choose a time')?.disabled).toBe(true);
    press(button('Friday, 10 AM'));
    press(button('Book Friday, 10 AM'));
    expect(demo.querySelector('app-slip')?.textContent).toContain('Deep clean, 3 bed, 2 bath');
  });

  it('answers the ready-made or custom checklist', async () => {
    const harness = await RouterTestingHarness.create('/cleaning/crew-scheduling');
    const check = harness.routeNativeElement!.querySelector('app-fit-check')!;
    expect(check.textContent).toContain('ready-made tool is probably enough');
    check.querySelector<HTMLInputElement>('input')!.click();
    harness.detectChanges();
    expect(check.querySelector('[role="status"]')?.textContent).toContain('1 of 4');

    check.querySelector<HTMLAnchorElement>('a.button')!.click();
    await vi.waitFor(() => {
      const message = harness.routeNativeElement!.querySelector('textarea')?.value;
      expect(message).toMatch(
        /^Janitorial scheduling software\. I checked:\n- You manage many sites/,
      );
    });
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

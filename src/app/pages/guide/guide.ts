import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Card } from '../../components/card/card';
import { Sections } from '../../components/sections/sections';
import { Guide, Project, Service } from '../../data/services';

@Component({
  imports: [Breadcrumb, Card, RouterLink, Sections],
  selector: 'app-guide',
  templateUrl: './guide.html',
})
export class GuidePage {
  /** All three are filled from the route data in app.routes.ts. */
  readonly service = input.required<Service>();
  readonly project = input.required<Project>();
  readonly guide = input.required<Guide>();

  protected readonly hubPath = computed(() => `/${this.service().slug}`);
  protected readonly appPath = computed(() => `${this.hubPath()}/${this.project().slug}`);
  /** The app page first, then the other guides for the same app. */
  protected readonly related = computed(() => [
    { title: this.project().seo.title, text: this.project().summary, link: this.appPath() },
    ...(this.project().guides ?? [])
      .filter((guide) => guide.slug !== this.guide().slug)
      .map((guide) => ({
        title: guide.name,
        text: guide.summary,
        link: `${this.appPath()}/${guide.slug}`,
      })),
  ]);
}

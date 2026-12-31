import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Card } from '../../components/card/card';
import { Sections } from '../../components/sections/sections';
import { Guide, Project, Service } from '../../data/services';

@Component({
  imports: [Breadcrumb, Card, RouterLink, Sections],
  selector: 'app-project',
  templateUrl: './project.html',
})
export class ProjectPage {
  /** Both are filled from the route data in app.routes.ts. */
  readonly service = input.required<Service>();
  readonly project = input.required<Project>();

  protected readonly others = computed(() =>
    this.service().projects.filter((p) => p.slug !== this.project().slug),
  );

  protected guidePath(guide: Guide): string {
    return `/${this.service().slug}/${this.project().slug}/${guide.slug}`;
  }
}

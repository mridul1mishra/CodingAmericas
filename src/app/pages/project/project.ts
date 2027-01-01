import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppChooser } from '../../components/app-chooser/app-chooser';
import { BookingDemo } from '../../components/booking-demo/booking-demo';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Faq } from '../../components/faq/faq';
import { QueueDemo } from '../../components/queue-demo/queue-demo';
import { Sections } from '../../components/sections/sections';
import { ShiftBoard } from '../../components/shift-board/shift-board';
import { Guide, Project, Service } from '../../data/services';

@Component({
  imports: [AppChooser, BookingDemo, Breadcrumb, Faq, QueueDemo, RouterLink, Sections, ShiftBoard],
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

import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Faq } from '../../components/faq/faq';
import { PriceList } from '../../components/price-list/price-list';
import { Sections } from '../../components/sections/sections';
import { Slip } from '../../components/slip/slip';
import { Service } from '../../data/services';

@Component({
  imports: [Breadcrumb, Faq, PriceList, RouterLink, Sections, Slip],
  selector: 'app-industry',
  templateUrl: './industry.html',
})
export class Industry {
  /** Filled from the route data in app.routes.ts. */
  readonly service = input.required<Service>();

  /** Every guide below this industry's apps. */
  protected readonly guides = computed(() =>
    this.service().projects.flatMap((app) =>
      (app.guides ?? []).map((guide) => ({
        title: guide.seo.title,
        text: guide.summary,
        link: `/${this.service().slug}/${app.slug}/${guide.slug}`,
      })),
    ),
  );
}

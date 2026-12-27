import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Card } from '../../components/card/card';
import { Service } from '../../data/services';

@Component({
  imports: [Breadcrumb, Card, NgTemplateOutlet, RouterLink],
  selector: 'app-industry',
  templateUrl: './industry.html',
})
export class Industry {
  /** Filled from the route data in app.routes.ts. */
  readonly service = input.required<Service>();
}

import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Section } from '../../data/services';
import { FitCheck } from '../fit-check/fit-check';

/** Shows the longer text sections of a hub or app page. */
@Component({
  imports: [FitCheck, NgTemplateOutlet, RouterLink],
  selector: 'app-sections',
  templateUrl: './sections.html',
})
export class Sections {
  readonly sections = input<Section[]>();
  /** The slug of the hub, used to link to its apps. */
  readonly hub = input.required<string>();
  /** What the page is about. Used by a checklist. */
  readonly topic = input('');

  /** "Payroll:" in the data becomes the heading "Payroll". */
  protected readonly title = (lead: string) => lead.replace(/[:.]$/, '');
  protected readonly sentence = (text: string) =>
    text.replace(/^“?./u, (start) => start.toUpperCase());
}

import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Section } from '../../data/services';

/** Shows the longer text sections of a hub or app page. */
@Component({
  imports: [NgTemplateOutlet, RouterLink],
  selector: 'app-sections',
  templateUrl: './sections.html',
})
export class Sections {
  readonly sections = input<Section[]>();
  /** The slug of the hub, used to link to its apps. */
  readonly hub = input.required<string>();
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { TECHNOLOGY } from '../../data/services';
import { SITE } from '../../site.config';

@Component({
  imports: [Breadcrumb, RouterLink],
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  protected readonly site = SITE;
  protected readonly services = TECHNOLOGY.projects;
}

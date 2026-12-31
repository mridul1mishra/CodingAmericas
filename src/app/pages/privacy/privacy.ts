import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { SITE } from '../../site.config';

/** Must match what the site really collects. See server/store.mjs before changing either one. */
@Component({
  imports: [Breadcrumb],
  selector: 'app-privacy',
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly site = SITE;
}

import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { SITE } from '../../site.config';

@Component({
  imports: [Breadcrumb],
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly site = SITE;
}

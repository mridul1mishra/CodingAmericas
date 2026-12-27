import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Shows "Home > Parent > Current page". The current page is plain text, not a link. */
@Component({
  imports: [RouterLink],
  selector: 'app-breadcrumb',
  styleUrl: './breadcrumb.scss',
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly current = input.required<string>();
  /** The page one level up. Leave it out when that is Home. */
  readonly parent = input<{ name: string; link: string }>();
}

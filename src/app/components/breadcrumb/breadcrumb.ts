import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Shows "Home > Parents > Current page". The current page is plain text, not a link. */
@Component({
  imports: [RouterLink],
  selector: 'app-breadcrumb',
  styleUrl: './breadcrumb.scss',
  templateUrl: './breadcrumb.html',
})
export class Breadcrumb {
  readonly current = input.required<string>();
  /** The pages between Home and this one, from the top down. */
  readonly parents = input<{ name: string; link: string }[]>([]);
}

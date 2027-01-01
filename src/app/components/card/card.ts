import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** A linked card with a title, description, and optional image. */
@Component({
  imports: [RouterLink],
  selector: 'app-card',
  styleUrl: './card.scss',
  templateUrl: './card.html',
})
export class Card {
  readonly image = input<string>();
  readonly imageAlt = input('');
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly link = input.required<string>();
}

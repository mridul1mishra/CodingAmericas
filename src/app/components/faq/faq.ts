import { Component, input } from '@angular/core';
import { Question } from '../../data/services';

/** Questions that open and close. The answers are always in the page, so search engines read them. */
@Component({
  selector: 'app-faq',
  styleUrl: './faq.scss',
  templateUrl: './faq.html',
})
export class Faq {
  readonly questions = input.required<Question[]>();
}

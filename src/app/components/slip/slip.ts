import { Component, input } from '@angular/core';
import { Slip as SlipData } from '../../data/services';

/** A small paper slip that shows what one app holds, with made-up details. */
@Component({
  selector: 'app-slip',
  styleUrl: './slip.scss',
  templateUrl: './slip.html',
})
export class Slip {
  readonly slip = input.required<SlipData>();
}

import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Section } from '../../data/services';

/** "Ready-made or custom?" as a checklist that answers as the reader ticks it. The answers are only passed to
 * the contact form, where the reader can change them before sending. */
@Component({
  imports: [RouterLink],
  selector: 'app-fit-check',
  styleUrl: './fit-check.scss',
  templateUrl: './fit-check.html',
})
export class FitCheck {
  readonly section = input.required<Section>();
  /** What the page is about, so the message says what the answers refer to. */
  readonly topic = input.required<string>();

  private readonly ticked = signal<ReadonlySet<string>>(new Set());
  protected readonly count = computed(() => this.ticked().size);

  /** Starts the message on the contact form. See Contact. */
  protected readonly answers = computed(() => {
    const points = (this.section().points ?? []).filter(({ text }) => this.ticked().has(text));
    const list = points.map(({ text }) => `- ${text}`).join('\n');
    return { message: `${this.topic()}. I checked:\n${list}\n\n` };
  });

  protected toggle(text: string): void {
    this.ticked.update((before) => {
      const after = new Set(before);
      if (!after.delete(text)) after.add(text);
      return after;
    });
  }
}

import { Location } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { SITE } from '../../site.config';

@Component({
  imports: [Breadcrumb, RouterLink],
  selector: 'app-contact',
  styleUrl: './contact.scss',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly site = SITE;
  /** Answers ticked on another page, if the visitor came from there. See FitCheck. */
  protected readonly start =
    (inject(Location).getState() as { message?: string } | null)?.message ?? '';
  protected readonly budgets = [
    'Not sure yet',
    'Under $10,000',
    '$10,000 to $25,000',
    '$25,000 to $50,000',
    'Over $50,000',
  ];
  protected readonly state = signal<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  protected readonly message = signal('');
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  /** Sends the form to api/contact.mjs, which only exists on the live site. */
  protected async send(event: Event): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') return;
    const form = new FormData(event.target as HTMLFormElement);
    this.message.set('');
    this.state.set('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { accept: 'application/json' },
        body: form,
      });
      const { message } = (await response.json()) as { message: string };
      this.message.set(message);
      this.state.set(response.ok ? 'sent' : 'failed');
      // The form disappears, so go back up to the heading.
      if (response.ok) this.heading().nativeElement.focus();
    } catch {
      this.message.set(`Your message could not be sent. Please email ${SITE.email} instead.`);
      this.state.set('failed');
    }
  }
}

import { Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MENU } from './data/menu';
import { SITE } from './site.config';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  host: {
    '(document:click)': 'closeIfOutside($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class App {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly site = SITE;
  protected readonly menus = MENU;
  protected readonly year = new Date().getFullYear();
  /** Name of the open dropdown, or null when all are closed. */
  protected readonly openMenu = signal<string | null>(null);

  protected toggle(name: string): void {
    this.openMenu.update((open) => (open === name ? null : name));
  }

  protected close(): void {
    this.openMenu.set(null);
  }

  protected closeIfOutside(event: Event): void {
    const nav = this.element.nativeElement.querySelector('header nav');
    if (!nav?.contains(event.target as Node)) this.close();
  }
}

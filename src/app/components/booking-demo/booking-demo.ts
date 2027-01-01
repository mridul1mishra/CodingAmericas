import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { Slip } from '../slip/slip';

const PER_HOUR = 50;

/** A small working example: the price and the open times change as the visitor chooses. */
@Component({
  imports: [Slip],
  selector: 'app-booking-demo',
  styleUrl: './booking-demo.scss',
  templateUrl: './booking-demo.html',
})
export class BookingDemo {
  protected readonly types = [
    { name: 'Regular', factor: 1 },
    { name: 'Deep clean', factor: 1.5 },
    { name: 'Move-out', factor: 2 },
  ];
  protected readonly repeats = [
    { name: 'One time', discount: 0 },
    { name: 'Monthly', discount: 0.05 },
    { name: 'Every 2 weeks', discount: 0.1 },
    { name: 'Weekly', discount: 0.15 },
  ];
  /** How long a crew is free at each time. */
  private readonly openings = [
    { time: 'Thursday, 9 AM', hours: 4 },
    { time: 'Thursday, 2 PM', hours: 3 },
    { time: 'Friday, 10 AM', hours: 6 },
    { time: 'Saturday, 8 AM', hours: 10 },
  ];

  protected readonly bedrooms = signal(3);
  protected readonly bathrooms = signal(2);
  protected readonly type = signal(this.types[0]);
  protected readonly repeat = signal(this.repeats[0]);
  protected readonly oven = signal(false);
  private readonly chosen = signal('');
  protected readonly booked = signal(false);

  protected readonly rooms = [
    { name: 'Bedrooms', count: this.bedrooms },
    { name: 'Bathrooms', count: this.bathrooms },
  ];

  protected readonly hours = computed(
    () =>
      (1 + (this.bedrooms() + this.bathrooms()) / 2) * this.type().factor + (this.oven() ? 0.5 : 0),
  );
  /** Rounded to the nearest $5. */
  protected readonly price = computed(
    () => Math.round((this.hours() * PER_HOUR * (1 - this.repeat().discount)) / 5) * 5,
  );
  protected readonly times = computed(() =>
    this.openings.filter(({ hours }) => hours >= this.hours()).map(({ time }) => time),
  );
  /** Falls back to nothing when a longer job no longer fits the chosen time. */
  protected readonly time = computed(() =>
    this.times().includes(this.chosen()) ? this.chosen() : '',
  );

  protected readonly slip = computed(() => ({
    title: this.time(),
    rows: [
      ['Job', `${this.type().name}, ${this.bedrooms()} bed, ${this.bathrooms()} bath`],
      ['How often', this.repeat().name],
      ['Price', `$${this.price()}`],
    ] as [string, string][],
    status: 'Booked, and on the crew’s calendar',
  }));

  private readonly result = viewChild.required<ElementRef<HTMLElement>>('result');

  protected choose(time: string): void {
    this.chosen.set(time);
  }

  protected book(booked: boolean): void {
    this.booked.set(booked);
    // The button that was pressed is replaced, so keep the keyboard in the same place.
    this.result().nativeElement.focus();
  }
}

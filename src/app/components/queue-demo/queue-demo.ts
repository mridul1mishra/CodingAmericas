import { Component, computed, signal } from '@angular/core';

/** A small working example of a message queue: orders wait while the ERP is off, and none are lost. */
@Component({
  selector: 'app-queue-demo',
  styleUrl: './queue-demo.scss',
  templateUrl: './queue-demo.html',
})
export class QueueDemo {
  /** How many orders fit on the example before it asks for the ERP to be turned on. */
  protected readonly limit = 5;

  protected readonly running = signal(true);
  protected readonly waiting = signal<number[]>([]);
  protected readonly received = signal<number[]>([]);
  private nextOrder = 2081;

  protected readonly message = computed(() => {
    const count = this.waiting().length;
    if (count) return `${count} ${count === 1 ? 'order is' : 'orders are'} waiting. None are lost.`;
    if (!this.running()) return 'The ERP is off. Place an order and see where it goes.';
    return this.received().length
      ? 'Every order has reached the ERP.'
      : 'The ERP is on, so orders go straight through.';
  });

  protected order(): void {
    const order = this.nextOrder++;
    if (this.running()) this.receive([order]);
    else this.waiting.update((orders) => [...orders, order]);
  }

  protected toggle(): void {
    this.running.update((running) => !running);
    if (!this.running()) return;
    this.receive(this.waiting());
    this.waiting.set([]);
  }

  /** Keeps the newest few on screen. */
  private receive(orders: number[]): void {
    this.received.update((before) => [...before, ...orders].slice(-this.limit));
  }
}

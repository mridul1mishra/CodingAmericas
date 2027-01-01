import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';

interface Line {
  /** What the store calls it, and what the supplier calls it. */
  product: string;
  supplier: string;
  oldCost: number;
  newCost: number;
  price: number;
}

/** The share of each price the store wants to keep. */
const TARGET = 0.5;

/** A small working example: a supplier's new price list, with only the problems left to decide. */
@Component({
  selector: 'app-price-list',
  styleUrl: './price-list.scss',
  templateUrl: './price-list.html',
})
export class PriceList {
  private readonly lines: Line[] = [
    { product: 'Glass vase', supplier: 'VASE GLS CLR 11IN', oldCost: 14, newCost: 17, price: 32 },
    { product: 'Tea towel', supplier: 'TWL KTCHN CTN-BLU', oldCost: 5, newCost: 6.5, price: 12 },
    { product: 'Blue mug', supplier: 'MUG 12OZ BL', oldCost: 8, newCost: 8, price: 19 },
    { product: 'Candle', supplier: 'CNDL SOY LRG', oldCost: 6, newCost: 5.5, price: 14 },
  ];

  /** The price chosen for each product that needed a decision. */
  private readonly decisions = signal<Record<string, number>>({});

  protected readonly rows = computed(() =>
    this.lines.map((line) => {
      const decided = this.decisions()[line.product];
      const price = decided ?? line.price;
      const needsDecision = kept(line.price, line.newCost) < TARGET;
      return {
        ...line,
        price,
        kept: Math.round(kept(price, line.newCost) * 100),
        suggested: Math.ceil(line.newCost / (1 - TARGET)),
        open: needsDecision && decided === undefined,
        cost:
          line.newCost === line.oldCost
            ? `Cost is still ${money(line.newCost)}`
            : `Cost was ${money(line.oldCost)}, now ${money(line.newCost)}`,
      };
    }),
  );
  protected readonly left = computed(() => this.rows().filter((row) => row.open).length);
  protected readonly changed = computed(
    () =>
      this.lines.filter((line) => (this.decisions()[line.product] ?? line.price) !== line.price)
        .length,
  );

  private readonly status = viewChild.required<ElementRef<HTMLElement>>('status');
  protected readonly money = money;

  protected decide(product: string, price: number): void {
    this.decisions.update((before) => ({ ...before, [product]: price }));
    // The button that was pressed disappears, so move the keyboard to the result.
    this.status().nativeElement.focus();
  }

  protected restart(): void {
    this.decisions.set({});
    this.status().nativeElement.focus();
  }
}

const kept = (price: number, cost: number) => (price - cost) / price;
const money = (amount: number) => `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;

import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';

/** Hours run from 18 (6 PM) to 30 (6 AM the next day). */
interface Shift {
  person: string;
  start: number;
  end: number;
}

const FIRST_HOUR = 18;
const HOURS = 12;

/** A small working example: one cleaner calls in sick, and the visitor covers the shift. */
@Component({
  selector: 'app-shift-board',
  styleUrl: './shift-board.scss',
  templateUrl: './shift-board.html',
})
export class ShiftBoard {
  protected readonly stage = signal<'planned' | 'sick' | 'covered'>('planned');

  protected readonly hours = [18, 21, 24, 27, 30];
  private readonly sickShift: Shift = { person: 'Luis', start: 22, end: 26 };
  private readonly buildings: { name: string; shifts: Shift[] }[] = [
    { name: 'Medical office', shifts: [{ person: 'Ana', start: 18, end: 22 }, this.sickShift] },
    { name: 'Elementary school', shifts: [{ person: 'Dee', start: 18, end: 23 }] },
    { name: 'Law firm', shifts: [{ person: 'Sam', start: 20, end: 24 }] },
    { name: 'Bank branch', shifts: [{ person: 'Priya', start: 24, end: 27 }] },
  ];

  /** Only people who are free, trained, and under their hours can be offered the shift. */
  protected readonly people = [
    { name: 'Rosa', reason: 'Free, trained for medical offices, 24 hours this week', ok: true },
    { name: 'Ana', reason: 'Trained, but this would put her into overtime', ok: false },
    { name: 'Ken', reason: 'Free, but not trained for medical offices', ok: false },
    { name: 'Sam', reason: 'At the law firm until midnight', ok: false },
  ];

  protected readonly rows = computed(() =>
    this.buildings.map(({ name, shifts }) => ({
      name,
      shifts: shifts.map((shift) => {
        const affected = shift === this.sickShift && this.stage() !== 'planned';
        const open = affected && this.stage() === 'sick';
        return {
          label: open ? 'Open' : affected ? 'Rosa' : shift.person,
          time: `${clock(shift.start)} to ${clock(shift.end)}`,
          left: this.position(shift.start),
          width: ((shift.end - shift.start) / HOURS) * 100,
          open,
          covered: affected && !open,
        };
      }),
    })),
  );

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  protected readonly clock = clock;

  protected position(hour: number): number {
    return ((hour - FIRST_HOUR) / HOURS) * 100;
  }

  protected go(stage: 'planned' | 'sick' | 'covered'): void {
    this.stage.set(stage);
    // The button that was pressed is replaced, so keep the keyboard in the same place.
    this.panel().nativeElement.focus();
  }
}

function clock(hour: number): string {
  const h = hour % 24;
  if (h === 0) return 'midnight';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
}

import { Component, computed, signal } from '@angular/core';

/** Suggests a browser app, a shared phone app, or native apps from a few yes or no answers. */
@Component({
  selector: 'app-chooser',
  styleUrl: './app-chooser.scss',
  templateUrl: './app-chooser.html',
})
export class AppChooser {
  protected readonly needs = [
    { id: 'store', text: 'Customers should find it in the App Store or Google Play' },
    { id: 'offline', text: 'It must work for hours without a signal' },
    { id: 'device', text: 'It talks to other devices, such as Bluetooth scanners' },
    { id: 'heavy', text: 'It needs heavy graphics or the newest phone features' },
  ];
  private readonly chosen = signal<ReadonlySet<string>>(new Set());

  protected readonly answer = computed(() => {
    const chosen = this.chosen();
    if (chosen.has('heavy')) {
      return {
        name: 'Native iOS and Android apps',
        reason:
          'You get everything the phone can do. It usually costs the most, because there are two apps to build and look after.',
      };
    }
    if (chosen.size) {
      return {
        name: 'One app for both, with React Native or Flutter',
        reason:
          'Most of the code is shared between iPhone and Android, and the app can still use the phone’s own features.',
      };
    }
    return {
      name: 'You may not need a phone app',
      reason:
        'A web app that fits a phone screen is cheaper, works on every device, and updates without an app store.',
    };
  });

  protected toggle(id: string): void {
    this.chosen.update((before) => {
      const after = new Set(before);
      if (!after.delete(id)) after.add(id);
      return after;
    });
  }
}

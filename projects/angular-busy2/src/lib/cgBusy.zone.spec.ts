import { Component, NgZone, provideZoneChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import { CgBusyDirective } from './cgBusy.directive';

@Component({
  selector: 'cg-zone-host',
  imports: [CgBusyDirective],
  template: `<section><div [cgBusy]="busy()" [cgBusyConfig]="{ delay: 50, minDuration: 300 }"></div></section>`
})
class ZoneHost {
  busy = signal<boolean | Promise<unknown>>(false);
}

@Component({
  selector: 'cg-zone-server-app',
  imports: [CgBusyDirective],
  template: `<section><div [cgBusy]="busy" [cgBusyConfig]="{ delay: 50, minDuration: 5000 }">Content</div></section>`
})
class ZoneServerApp {
  busy = new Promise(resolve => setTimeout(resolve, 100));
}

// Applications with zone.js, run by `ng test angular-busy2 -c zone`.
describe('CgBusyDirective with zone.js', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZoneChangeDetection()] });
  });

  const isBusy = (element: HTMLElement) => !(element.querySelector('.cg-busy') as HTMLElement).hidden;

  it('runs in a zone', () => {
    expect(TestBed.inject(NgZone).constructor.name).not.toBe('NoopNgZone');
  });

  it('follows the busy state with delay and minDuration', async () => {
    const fixture = TestBed.createComponent(ZoneHost);
    fixture.autoDetectChanges();
    let resolve!: () => void;
    fixture.componentInstance.busy.set(new Promise<void>(r => (resolve = r)));
    await vi.waitFor(() => expect(isBusy(fixture.nativeElement)).toBe(true));
    resolve();
    await vi.waitFor(() => expect(isBusy(fixture.nativeElement)).toBe(false));
  });

  it('does not keep the application unstable for delay and minDuration', async () => {
    const fixture = TestBed.createComponent(ZoneHost);
    fixture.autoDetectChanges();
    // Busy for 100ms, past the delay of 50ms: shown until minDuration ends at 350ms.
    fixture.componentInstance.busy.set(new Promise(resolve => setTimeout(resolve, 100)));
    await vi.waitFor(() => expect(isBusy(fixture.nativeElement)).toBe(true));
    const start = performance.now();
    await fixture.whenStable();
    expect(performance.now() - start).toBeLessThan(150);
    expect(isBusy(fixture.nativeElement)).toBe(true);
  });

  it('does not hold up server side rendering for delay and minDuration', async () => {
    const start = performance.now();
    const html = await renderApplication(
      (context: BootstrapContext) => bootstrapApplication(ZoneServerApp, { providers: [provideZoneChangeDetection()] }, context),
      { document: '<html><head></head><body><cg-zone-server-app></cg-zone-server-app></body></html>', url: '/' }
    );
    expect(html).toContain('Content');
    expect(performance.now() - start).toBeLessThan(2000);
  });
});

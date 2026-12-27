import { AsyncPipe } from '@angular/common';
import { Component, signal, Signal, TemplateRef, viewChild, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { map, Observable, of, retry, Subject, Subscription } from 'rxjs';
import { CgBusyDirective } from './cgBusy.directive';
import { BUSY_OPTIONS, CgBusyDefaults, CgBusyOptions } from './cgBusyDefaults';

type Trackable = Promise<unknown> | Subscription | Observable<unknown> | Signal<unknown>;

@Component({
  selector: 'cg-host',
  imports: [CgBusyDirective],
  template: `
    <section>
      <div [cgBusy]="busy()" [cgBusyConfig]="config()"></div>
    </section>
  `
})
class Host {
  busy = signal<boolean | number | Trackable | Trackable[]>(false);
  config = signal<CgBusyOptions>({});
}

@Component({
  selector: 'cg-conditional-host',
  imports: [CgBusyDirective],
  template: `
    <section>
      @if (show()) {
        <div [cgBusy]="busy"></div>
      }
    </section>
  `
})
class ConditionalHost {
  show = signal(true);
  busy = signal(true);
}

@Component({
  selector: 'cg-positioned-host',
  imports: [CgBusyDirective],
  template: ` <section style="position: absolute"><div [cgBusy]="busy()"></div></section> `
})
class PositionedHost {
  busy = signal(true);
}

@Component({
  selector: 'cg-template-host',
  imports: [CgBusyDirective],
  template: `
    <section><div [cgBusy]="true" [cgBusyConfig]="{ templateRef: custom, message: 'Hi' }"></div></section>
    <ng-template #custom let-options="options"
      ><i class="custom">{{ options.message }}</i></ng-template
    >
  `
})
class TemplateHost {
  custom = viewChild.required<TemplateRef<unknown>>('custom');
}

@Component({
  selector: 'cg-dialog',
  template: `
    @if (open()) {
      <section><ng-content /></section>
    }
  `
})
class Dialog {
  open = signal(false);
}

@Component({
  selector: 'cg-dialog-host',
  imports: [CgBusyDirective, Dialog],
  template: `<cg-dialog><div [cgBusy]="true"></div></cg-dialog>`
})
class DialogHost {
  dialog = viewChild.required(Dialog);
}

@Component({
  selector: 'cg-async-host',
  imports: [AsyncPipe, CgBusyDirective],
  template: `<section>
    <div [cgBusy]="request()" [cgBusyConfig]="{ delay: delay }">{{ request() | async }}</div>
  </section>`
})
class AsyncHost {
  request = signal<Observable<unknown>>(new Subject());
  delay = 0;
}

@Component({
  selector: 'cg-async-binding-host',
  imports: [AsyncPipe, CgBusyDirective],
  template: `<section><div [cgBusy]="request" [cgBusyConfig]="{ delay: 100 }" [title]="request | async"></div></section>`
})
class AsyncBindingHost {
  request!: Observable<unknown>;
}

@Component({
  selector: 'cg-container-host',
  imports: [CgBusyDirective],
  template: `<section><ng-container [cgBusy]="busy()"></ng-container></section>`
})
class ContainerHost {
  busy = signal(false);
}

@Component({
  selector: 'cg-styled-host',
  imports: [CgBusyDirective],
  styles: 'section { position: absolute; }',
  template: `<section><div [cgBusy]="true"></div></section>`
})
class StyledHost {}

function isBusy(fixture: ComponentFixture<unknown>): boolean {
  const overlay = fixture.nativeElement.querySelector('.cg-busy') as HTMLElement | null;
  if (!overlay) {
    throw new Error('The overlay was not rendered');
  }
  return !overlay.hidden;
}

/** Advances fake time and flushes everything Angular scheduled in between. */
async function advance(fixture: ComponentFixture<unknown>, ms = 1): Promise<void> {
  fixture.detectChanges();
  await vi.advanceTimersByTimeAsync(ms);
  fixture.detectChanges();
}

function deferred<T = unknown>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe('CgBusyDirective', () => {
  let fixture: ComponentFixture<Host>;
  let host: Host;

  async function setup(busy: ReturnType<Host['busy']>, config: CgBusyOptions = {}) {
    fixture = TestBed.createComponent(Host);
    host = fixture.componentInstance;
    host.busy.set(busy);
    host.config.set(config);
    await advance(fixture);
  }

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  describe('booleans and numbers', () => {
    it.each([true, 1])('is busy for %s', async value => {
      await setup(value);
      expect(isBusy(fixture)).toBe(true);
    });

    it.each([false, 0])('is idle for %s', async value => {
      await setup(value);
      expect(isBusy(fixture)).toBe(false);
    });

    it('follows changes', async () => {
      await setup(true);
      host.busy.set(false);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      host.busy.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });

    it.each([null, undefined])('is idle for %s, also in an array', async value => {
      await setup(value as unknown as boolean);
      expect(isBusy(fixture)).toBe(false);
      host.busy.set([value as unknown as Promise<unknown>, deferred().promise]);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });

    it('throws for anything else, and stops listening to the observables next to it', async () => {
      const request = new Subject<number>().asObservable();
      fixture = TestBed.createComponent(Host);
      fixture.componentInstance.busy.set([request, 'loading' as unknown as Promise<unknown>]);
      expect(() => fixture.detectChanges()).toThrow('cgBusy expects a Promise');
      expect(Object.hasOwn(request, 'subscribe')).toBe(false);
    });

    it('does not flash after being switched off during the delay', async () => {
      await setup(true, { delay: 100, minDuration: 500 });
      host.busy.set(false);
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(false);
    });
  });

  describe('promises', () => {
    it('is busy until the promise resolves', async () => {
      const d = deferred();
      await setup(d.promise);
      expect(isBusy(fixture)).toBe(true);
      d.resolve('truthy value');
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    // The test run itself fails on an unhandled rejection.
    it('hides when the promise fails, without an unhandled rejection', async () => {
      const d = deferred();
      const onError = vi.fn();
      d.promise.catch(onError);
      await setup(d.promise);
      expect(isBusy(fixture)).toBe(true);
      d.reject('failed');
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      expect(onError).toHaveBeenCalledExactlyOnceWith('failed');
    });

    it('waits for every promise of an array', async () => {
      const a = deferred();
      const b = deferred();
      await setup([a.promise, b.promise]);
      a.resolve(1);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      b.resolve(1);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('ignores a replaced promise', async () => {
      const a = deferred();
      const b = deferred();
      await setup(a.promise);
      host.busy.set(b.promise);
      await advance(fixture);
      a.resolve(1);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });
  });

  it('stays visible when something pending is replaced, without waiting for the delay again', async () => {
    await setup(2, { delay: 300 });
    await advance(fixture, 350);
    expect(isBusy(fixture)).toBe(true);
    host.busy.set(1);
    await advance(fixture);
    expect(isBusy(fixture)).toBe(true);
    host.busy.set(deferred().promise);
    await advance(fixture);
    expect(isBusy(fixture)).toBe(true);
  });

  it('applies the delay when the array has an already closed subscription', async () => {
    await setup([deferred().promise, of(1).subscribe()], { delay: 300 });
    expect(isBusy(fixture)).toBe(false);
    await advance(fixture, 310);
    expect(isBusy(fixture)).toBe(true);
  });

  it('stays visible when replaced by an array with an already closed subscription', async () => {
    await setup([deferred().promise], { delay: 300 });
    await advance(fixture, 310);
    host.busy.set([of(1).subscribe(), deferred().promise]);
    await advance(fixture);
    expect(isBusy(fixture)).toBe(true);
  });

  it.each(['first to second', 'second to first'])('stays visible when handed over between signals, %s', async order => {
    const signals = [signal(false), signal(false)];
    const [from, to] = order === 'first to second' ? signals : [...signals].reverse();
    from.set(true);
    await setup(signals, { delay: 300 });
    await advance(fixture, 310);
    expect(isBusy(fixture)).toBe(true);
    from.set(false);
    to.set(true);
    await advance(fixture);
    expect(isBusy(fixture)).toBe(true);
    to.set(false);
    await advance(fixture);
    expect(isBusy(fixture)).toBe(false);
  });

  it('does not postpone the delay when something pending is replaced', async () => {
    await setup(3, { delay: 300 });
    await advance(fixture, 200);
    host.busy.set(2);
    await advance(fixture, 50);
    expect(isBusy(fixture)).toBe(false);
    await advance(fixture, 100);
    expect(isBusy(fixture)).toBe(true);
  });

  it('does not show a promise again once it settled', async () => {
    const d = deferred();
    await setup(d.promise);
    d.resolve(1);
    await advance(fixture);
    fixture.destroy();
    await setup(d.promise, { minDuration: 500 });
    expect(isBusy(fixture)).toBe(false);
  });

  describe('subscriptions', () => {
    it('is busy until the subscription completes', async () => {
      const source = new Subject<number>();
      await setup(source.subscribe());
      expect(isBusy(fixture)).toBe(true);
      source.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('ignores a replaced subscription', async () => {
      const source = new Subject<number>();
      await setup(source.subscribe());
      host.busy.set(deferred().promise);
      await advance(fixture);
      source.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });

    it('does not show an already closed subscription', async () => {
      const subscription = new Subject<number>().subscribe();
      subscription.unsubscribe();
      await setup(subscription, { minDuration: 500 });
      expect(isBusy(fixture)).toBe(false);
    });
  });

  describe('observables', () => {
    let source: Subject<number>;
    let requests: number;
    let request: Observable<number>;

    beforeEach(() => {
      source = new Subject<number>();
      requests = 0;
      request = new Observable<number>(subscriber => {
        requests++;
        return source.subscribe(subscriber);
      });
    });

    it('never subscribes by itself', async () => {
      await setup(request);
      host.config.set({ message: 'changed' });
      await advance(fixture);
      expect(requests).toBe(0);
      expect(isBusy(fixture)).toBe(false);
    });

    it('is busy from when the application subscribes until it completes', async () => {
      await setup(request);
      request.subscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      source.next(1);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      source.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      expect(requests).toBe(1);
    });

    it('is busy when the application subscribes through operators', async () => {
      await setup(request);
      const values: number[] = [];
      request.pipe(map(value => value * 2)).subscribe(value => values.push(value));
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      source.next(2);
      source.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      expect(values).toEqual([4]);
      expect(requests).toBe(1);
    });

    it('hides when it fails and leaves the error to the application', async () => {
      await setup(request);
      const onError = vi.fn();
      request.subscribe({ error: onError });
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      source.error('failed');
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      expect(onError).toHaveBeenCalledExactlyOnceWith('failed');
    });

    it('waits for every subscription, however it ends', async () => {
      await setup(request);
      const first = request.subscribe();
      const second = request.subscribe();
      first.unsubscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      second.unsubscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('is busy again when subscribed again', async () => {
      await setup(request);
      for (let i = 0; i < 2; i++) {
        const subscription = request.subscribe();
        await advance(fixture);
        expect(isBusy(fixture)).toBe(true);
        subscription.unsubscribe();
        await advance(fixture);
        expect(isBusy(fixture)).toBe(false);
      }
    });

    it('does not flash when it completes synchronously', async () => {
      const cached = of(1);
      await setup(cached, { minDuration: 500 });
      cached.subscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('works with the async pipe', async () => {
      const async = TestBed.createComponent(AsyncHost);
      async.componentInstance.request.set(request);
      await advance(async);
      expect(isBusy(async)).toBe(true);
      source.next(5);
      source.complete();
      await advance(async);
      expect(isBusy(async)).toBe(false);
      expect(async.nativeElement.textContent).toContain('5');
      expect(requests).toBe(1);
    });

    it('works with the async pipe in a later binding of the same element', async () => {
      const async = TestBed.createComponent(AsyncBindingHost);
      async.componentInstance.request = request;
      await advance(async, 50);
      expect(isBusy(async)).toBe(false);
      await advance(async, 60);
      expect(isBusy(async)).toBe(true);
      source.complete();
      await advance(async);
      expect(isBusy(async)).toBe(false);
      async.destroy();
      expect(Object.hasOwn(request, 'subscribe')).toBe(false);
    });

    it('stays visible when the async pipe moves on to a new request, until that is done', async () => {
      const async = TestBed.createComponent(AsyncHost);
      async.componentInstance.delay = 300;
      async.componentInstance.request.set(request);
      await advance(async, 200);
      // Replaced during the delay, which goes on.
      async.componentInstance.request.set(new Subject());
      await advance(async, 150);
      expect(isBusy(async)).toBe(true);
      const last = new Subject();
      async.componentInstance.request.set(last);
      await advance(async);
      expect(isBusy(async)).toBe(true);
      last.complete();
      await advance(async);
      expect(isBusy(async)).toBe(false);
    });

    it('hides when replaced by an observable nobody subscribes to', async () => {
      await setup(true);
      host.busy.set(request);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('stays busy while operators subscribe again', async () => {
      const attempts: Subject<number>[] = [];
      const failing = new Observable<number>(subscriber => {
        const attempt = new Subject<number>();
        attempts.push(attempt);
        return attempt.subscribe(subscriber);
      });
      await setup(failing, { delay: 100 });
      failing.pipe(retry(1)).subscribe();
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(true);
      attempts[0].error('failed');
      await advance(fixture);
      expect(attempts.length).toBe(2);
      expect(isBusy(fixture)).toBe(true);
      attempts[1].complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('ignores an observable it cannot listen to, with a warning', async () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
      const frozen = Object.freeze(request);
      try {
        await setup(frozen);
        frozen.subscribe();
        await advance(fixture);
        expect(isBusy(fixture)).toBe(false);
        expect(warn).toHaveBeenCalledOnce();
      } finally {
        warn.mockRestore();
      }
      expect(requests).toBe(1);
    });

    it('waits for every observable of an array', async () => {
      const otherSource = new Subject<number>();
      const other = otherSource.asObservable();
      await setup([request, other]);
      request.subscribe();
      other.subscribe();
      source.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      otherSource.complete();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
      expect(requests).toBe(1);
    });

    it('is shared by several directives', async () => {
      await setup(request);
      const other = TestBed.createComponent(Host);
      request.subscribe();
      // Starts listening after the subscription, which the first directive already knows about.
      other.componentInstance.busy.set(request);
      await advance(other);
      expect(isBusy(other)).toBe(true);
      fixture.destroy();
      source.complete();
      await advance(other);
      expect(isBusy(other)).toBe(false);
    });

    it('restores the observable and leaves subscriptions alone when destroyed', async () => {
      await setup(request);
      expect(Object.hasOwn(request, 'subscribe')).toBe(true);
      request.subscribe();
      fixture.destroy();
      expect(Object.hasOwn(request, 'subscribe')).toBe(false);
      expect(source.observed).toBe(true);
    });

    it('keeps a subscribe method the application patched itself', async () => {
      const own = vi.fn(Observable.prototype.subscribe) as typeof request.subscribe;
      request.subscribe = own;
      await setup(request);
      request.subscribe();
      expect(own).toHaveBeenCalledTimes(1);
      fixture.destroy();
      expect(request.subscribe).toBe(own);
    });

    it('does not remove a patch applied on top, nor listens twice afterwards', async () => {
      await setup(request);
      const listening = request.subscribe;
      const onTop = function (this: Observable<number>, ...args: unknown[]) {
        return Reflect.apply(listening, this, args);
      } as typeof request.subscribe;
      request.subscribe = onTop;
      fixture.destroy();
      expect(request.subscribe).toBe(onTop);
      await setup(request);
      const subscription = request.subscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      subscription.unsubscribe();
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });
  });

  describe('signals', () => {
    let loading: WritableSignal<unknown>;

    beforeEach(() => {
      loading = signal<unknown>(false);
    });

    it('follows the signal repeatedly', async () => {
      await setup(loading);
      expect(isBusy(fixture)).toBe(false);
      for (const value of [true, false, true, false]) {
        loading.set(value);
        await advance(fixture);
        expect(isBusy(fixture)).toBe(value);
      }
    });

    it('is busy while any signal of an array is truthy', async () => {
      const other = signal(true);
      loading.set(true);
      await setup([loading, other]);
      loading.set(false);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      other.set(false);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('tracks a signal that was already used and idle elsewhere', async () => {
      loading.set(true);
      await setup(loading);
      loading.set(false);
      await advance(fixture);
      fixture.destroy();

      await setup(loading);
      loading.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });

    it('drives several directives at once', async () => {
      await setup(loading);
      const first = fixture;
      await setup(loading);
      loading.set(true);
      await advance(first);
      await advance(fixture);
      expect([isBusy(first), isBusy(fixture)]).toEqual([true, true]);
    });

    it('stops following a replaced signal', async () => {
      await setup(loading);
      host.busy.set(signal(false));
      await advance(fixture);
      loading.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('stops following a signal replaced by a boolean', async () => {
      await setup(loading);
      host.busy.set(false);
      await advance(fixture);
      loading.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(false);
    });

    it('follows a signal that is assigned again', async () => {
      await setup(loading);
      host.busy.set(false);
      await advance(fixture);
      host.busy.set(loading);
      loading.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });

    it('does not show minDuration for a signal that is falsy', async () => {
      await setup(loading, { minDuration: 500 });
      expect(isBusy(fixture)).toBe(false);
    });

    it('applies minDuration each time the signal turns truthy', async () => {
      await setup(loading, { minDuration: 500 });
      await advance(fixture, 1000);
      for (let i = 0; i < 2; i++) {
        loading.set(true);
        await advance(fixture, 10);
        loading.set(false);
        await advance(fixture, 100);
        expect(isBusy(fixture)).toBe(true);
        await advance(fixture, 500);
        expect(isBusy(fixture)).toBe(false);
      }
    });

    it('applies delay each time the signal turns truthy', async () => {
      await setup(loading, { delay: 200 });
      await advance(fixture, 1000);
      for (let i = 0; i < 2; i++) {
        loading.set(true);
        await advance(fixture, 100);
        expect(isBusy(fixture)).toBe(false);
        await advance(fixture, 150);
        expect(isBusy(fixture)).toBe(true);
        loading.set(false);
        await advance(fixture);
        expect(isBusy(fixture)).toBe(false);
      }
    });

    it('does not blink when the signal turns truthy again during minDuration', async () => {
      await setup(loading, { delay: 300, minDuration: 500 });
      loading.set(true);
      await advance(fixture, 310);
      loading.set(false);
      await advance(fixture, 250);
      loading.set(true);
      // Past the end of the first minDuration, before a second delay would be over.
      await advance(fixture, 270);
      expect(isBusy(fixture)).toBe(true);
    });

    it('never shows when the signal is truthy for less than the delay', async () => {
      await setup(loading, { delay: 200, minDuration: 500 });
      await advance(fixture, 1000);
      loading.set(true);
      await advance(fixture, 100);
      loading.set(false);
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(false);
    });

    it('keeps following after the options change', async () => {
      await setup(loading);
      host.config.set({ message: 'changed' });
      await advance(fixture);
      loading.set(true);
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
    });
  });

  describe('options', () => {
    it('waits for the delay', async () => {
      await setup(true, { delay: 100 });
      await advance(fixture, 50);
      expect(isBusy(fixture)).toBe(false);
      await advance(fixture, 60);
      expect(isBusy(fixture)).toBe(true);
    });

    it('never shows when the promise resolves within the delay', async () => {
      const d = deferred();
      await setup(d.promise, { delay: 100, minDuration: 500 });
      d.resolve(1);
      await advance(fixture, 200);
      expect(isBusy(fixture)).toBe(false);
    });

    it('keeps showing for minDuration', async () => {
      const d = deferred();
      await setup(d.promise, { minDuration: 300 });
      d.resolve(1);
      await advance(fixture, 200);
      expect(isBusy(fixture)).toBe(true);
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(false);
    });

    it('restarts minDuration for a new promise', async () => {
      const a = deferred();
      const b = deferred();
      await setup(a.promise, { minDuration: 300 });
      await advance(fixture, 200);
      host.busy.set(b.promise);
      b.resolve(1);
      await advance(fixture, 200);
      expect(isBusy(fixture)).toBe(true);
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(false);
    });

    it('stays visible when the message changes while busy', async () => {
      await setup(true, { delay: 100, message: 'one' });
      await advance(fixture, 150);
      host.config.set({ delay: 100, message: 'two' });
      await advance(fixture);
      expect(isBusy(fixture)).toBe(true);
      expect(fixture.nativeElement.querySelector('.cg-busy-default-text').textContent).toBe('two');
    });

    it('uses changed timings for the next busy period', async () => {
      await setup(false);
      host.config.set({ delay: 100 });
      await advance(fixture);
      host.busy.set(true);
      await advance(fixture, 50);
      expect(isBusy(fixture)).toBe(false);
      await advance(fixture, 60);
      expect(isBusy(fixture)).toBe(true);
    });

    it('applies wrapperClass and backdrop', async () => {
      await setup(true, { wrapperClass: 'mine', backdrop: false });
      expect(fixture.nativeElement.querySelector('.cg-busy').classList).toContain('mine');
      expect(fixture.nativeElement.querySelector('.cg-busy-backdrop').hidden).toBe(true);
    });

    it('falls back to the library defaults', async () => {
      await setup(true);
      expect(fixture.nativeElement.querySelector('.cg-busy-default-text').textContent).toBe('Please Wait...');
      expect(fixture.nativeElement.querySelector('.cg-busy-backdrop').hidden).toBe(false);
    });

    it('uses the default for an option which is undefined', async () => {
      await setup(true, { message: undefined, backdrop: undefined });
      expect(fixture.nativeElement.querySelector('.cg-busy-default-text').textContent).toBe('Please Wait...');
      expect(fixture.nativeElement.querySelector('.cg-busy-backdrop').hidden).toBe(false);
    });

    it('reads defaults from BUSY_OPTIONS', async () => {
      TestBed.configureTestingModule({ providers: [{ provide: BUSY_OPTIONS, useValue: { message: 'Custom', delay: 100 } }] });
      await setup(true);
      expect(isBusy(fixture)).toBe(false);
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(true);
      expect(fixture.nativeElement.querySelector('.cg-busy-default-text').textContent).toBe('Custom');
    });

    it('renders a template set as default', async () => {
      const template = TestBed.createComponent(TemplateHost);
      TestBed.inject(CgBusyDefaults).templateRef = template.componentInstance.custom();
      await setup(true, { message: 'Default template' });
      expect(fixture.nativeElement.querySelector('.custom').textContent).toBe('Default template');
    });

    it('keeps the timings of the current busy period when they change', async () => {
      await setup(deferred().promise, { delay: 100, minDuration: 300 });
      host.config.set({ delay: 1000, minDuration: 0 });
      await advance(fixture, 150);
      expect(isBusy(fixture)).toBe(true);
    });

    it('reads the template from BUSY_OPTIONS', async () => {
      const template = TestBed.createComponent(TemplateHost);
      const templateRef = template.componentInstance.custom();
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({ providers: [{ provide: BUSY_OPTIONS, useValue: { templateRef } }] });
      expect(TestBed.inject(CgBusyDefaults).templateRef).toBe(templateRef);
    });

    it('renders a custom template', async () => {
      const template = TestBed.createComponent(TemplateHost);
      await advance(template);
      expect(template.nativeElement.querySelector('.custom').textContent).toBe('Hi');
      expect(template.nativeElement.querySelector('.cg-busy-default-sign')).toBeNull();
    });
  });

  describe('accessibility', () => {
    const status = () => fixture.nativeElement.querySelector('[role=status]') as HTMLElement;
    const element = () => fixture.nativeElement.querySelector('section > div') as HTMLElement;

    it('announces the message only while busy', async () => {
      await setup(false, { message: 'Saving <b>now</b>' });
      await advance(fixture, 100);
      expect(status().textContent).toBe('');
      host.busy.set(true);
      await advance(fixture);
      expect(status().textContent).toBe('Saving now');
      host.busy.set(false);
      await advance(fixture);
      expect(status().textContent).toBe('');
    });

    it('announces the message when created busy, after the live region was rendered empty', async () => {
      fixture = TestBed.createComponent(Host);
      host = fixture.componentInstance;
      host.busy.set(true);
      fixture.detectChanges();
      expect(isBusy(fixture)).toBe(true);
      expect(status().textContent).toBe('');
      await advance(fixture, 50);
      expect(status().textContent).toBe('');
      await advance(fixture, 60);
      expect(status().textContent).toBe('Please Wait...');
    });

    it('announces the message as plain text, without copies of its links', async () => {
      await setup(true, { message: 'Saving, <a href="/cancel">cancel</a> &amp; <img src="x.png" alt="">' });
      await advance(fixture, 100);
      expect(status().textContent).toBe('Saving, cancel &');
      expect(status().children.length).toBe(0);
    });

    it('separates the lines and paragraphs of the message', async () => {
      await setup(true, { message: '<p>Saving</p><p>your file<br>please wait</p>' });
      await advance(fixture, 100);
      expect(status().textContent).toBe('Saving your file please wait');
    });

    it.each([
      ['<i aria-hidden="true">hourglass</i> Saving <span hidden>secret</span>', 'Saving'],
      ['Saving<hr>please wait', 'Saving please wait'],
      ['<dl><dt>File</dt><dd>a.txt</dd></dl>', 'File a.txt'],
      ['<img src="x.png" alt="Loading">', 'Loading']
    ])('announces %s as "%s"', async (message, text) => {
      await setup(true, { message });
      await advance(fixture, 100);
      expect(status().textContent).toBe(text);
    });

    it('updates the announced message', async () => {
      await setup(true);
      await advance(fixture, 100);
      host.config.set({ message: 'Almost done' });
      await advance(fixture);
      expect(status().textContent).toBe('Almost done');
    });

    it.each(['Uploading, <a href="/jobs">details</a>', '<details><summary>Uploading</summary>a.txt</details>'])(
      'leaves the visible message to screen readers when it has focusable content: %s',
      async message => {
        await setup(true, { message });
        await advance(fixture, 100);
        expect(fixture.nativeElement.querySelector('.cg-busy-default-sign').hasAttribute('aria-hidden')).toBe(false);
        expect(fixture.nativeElement.querySelector('.cg-busy-default-spinner').getAttribute('aria-hidden')).toBe('true');
      }
    );

    it('hides the visible copy of the message of the default template from screen readers', async () => {
      await setup(true);
      expect(fixture.nativeElement.querySelector('.cg-busy-default-sign').getAttribute('aria-hidden')).toBe('true');
    });

    it('keeps the live region outside of the aria-busy element', async () => {
      await setup(true);
      expect(element().contains(status())).toBe(false);
    });

    it('marks the element as aria-busy only while busy', async () => {
      await setup(true);
      expect(element().getAttribute('aria-busy')).toBe('true');
      host.busy.set(false);
      await advance(fixture);
      expect(element().hasAttribute('aria-busy')).toBe(false);
    });
  });

  it('works on an ng-container', async () => {
    const container = TestBed.createComponent(ContainerHost);
    await advance(container);
    expect(isBusy(container)).toBe(false);
    container.componentInstance.busy.set(true);
    await advance(container);
    expect(isBusy(container)).toBe(true);
    expect(container.nativeElement.querySelector('section').style.position).toBe('relative');
    container.componentInstance.busy.set(false);
    await advance(container);
    expect(isBusy(container)).toBe(false);
  });

  describe('placement', () => {
    it('makes the parent the positioning context', async () => {
      await setup(true);
      expect(fixture.nativeElement.querySelector('section').style.position).toBe('relative');
    });

    it('keeps the position of an already positioned parent', async () => {
      const positioned = TestBed.createComponent(PositionedHost);
      await advance(positioned);
      expect(positioned.nativeElement.querySelector('section').style.position).toBe('absolute');
    });

    it('keeps the position a stylesheet gives the parent', async () => {
      const styled = TestBed.createComponent(StyledHost);
      await advance(styled);
      const parent = styled.nativeElement.querySelector('section') as HTMLElement;
      expect(getComputedStyle(parent).position).toBe('absolute');
      expect(parent.style.position).toBe('');
    });

    it('positions a parent which became static later', async () => {
      const positioned = TestBed.createComponent(PositionedHost);
      await advance(positioned);
      const parent = positioned.nativeElement.querySelector('section') as HTMLElement;
      parent.style.position = '';
      positioned.componentInstance.busy.set(false);
      await advance(positioned);
      positioned.componentInstance.busy.set(true);
      await advance(positioned);
      expect(parent.style.position).toBe('relative');
    });

    it('positions the parent once projected content gets rendered', async () => {
      const host = TestBed.createComponent(DialogHost);
      await advance(host);
      host.componentInstance.dialog().open.set(true);
      await advance(host);
      expect(isBusy(host)).toBe(true);
      expect(host.nativeElement.querySelector('section').style.position).toBe('relative');
    });

    it('works as the root element of a control flow block', async () => {
      const conditional = TestBed.createComponent(ConditionalHost);
      await advance(conditional);
      expect(isBusy(conditional)).toBe(true);
      expect(conditional.nativeElement.querySelector('section').style.position).toBe('relative');

      conditional.componentInstance.show.set(false);
      await advance(conditional);
      expect(conditional.nativeElement.querySelector('.cg-busy')).toBeNull();

      conditional.componentInstance.busy.set(false);
      conditional.componentInstance.show.set(true);
      await advance(conditional);
      expect(isBusy(conditional)).toBe(false);
      conditional.componentInstance.busy.set(true);
      await advance(conditional);
      expect(isBusy(conditional)).toBe(true);
    });
  });

  it.each([
    ['delay', { delay: 1000, minDuration: 1000 }],
    ['minDuration', { minDuration: 1000 }]
  ])('leaves no timers behind when destroyed during %s', async (_, options) => {
    await setup(true, options);
    await advance(fixture, 100);
    fixture.destroy();
    // Lets the timers of Angular's own scheduling run, those of the directive would take 1000ms.
    await vi.advanceTimersByTimeAsync(20);
    expect(vi.getTimerCount()).toBe(0);
  });

  // The tests above run change detection themselves, these rely on Angular scheduling it, as in an application.
  describe('without manual change detection', () => {
    beforeEach(() => {
      vi.useRealTimers();
    });

    async function create(busy: ReturnType<Host['busy']>, config: CgBusyOptions = {}) {
      fixture = TestBed.createComponent(Host);
      host = fixture.componentInstance;
      host.busy.set(busy);
      host.config.set(config);
      await fixture.whenStable();
    }

    it('follows the subscriptions of an observable', async () => {
      const source = new Subject<number>();
      await create(source.asObservable());
      const request = host.busy() as Observable<number>;
      request.subscribe();
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(true));
      source.complete();
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(false));
    });

    it('follows a signal', async () => {
      const loading = signal(false);
      await create(loading);
      expect(isBusy(fixture)).toBe(false);
      loading.set(true);
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(true));
      loading.set(false);
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(false));
    });

    it('applies delay and minDuration', async () => {
      const d = deferred();
      const start = performance.now();
      await create(d.promise, { delay: 50, minDuration: 100 });
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(true));
      const shown = performance.now();
      expect(shown - start).toBeGreaterThanOrEqual(45);
      d.resolve(1);
      await vi.waitFor(() => expect(isBusy(fixture)).toBe(false));
      // Shown after the delay of 50ms at the earliest, then kept for minDuration.
      expect(performance.now() - start).toBeGreaterThanOrEqual(145);
    });

    it('announces the message', async () => {
      await create(true);
      await vi.waitFor(() => expect(fixture.nativeElement.querySelector('[role=status]').textContent).toBe('Please Wait...'));
    });
  });
});

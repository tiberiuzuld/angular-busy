import { effect, inject, Injector, isSignal, NgZone, Signal, signal, untracked } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { listenToSubscriptions } from './observableListener';

export type CgBusyTrackable = Promise<unknown> | Subscription | Observable<unknown> | Signal<unknown>;

export interface TrackerOptions {
  minDuration?: number;
  delay?: number;
}

interface TrackedEntry {
  readonly pending: boolean;
  stop: () => void;
}

type Timer = ReturnType<typeof setTimeout>;

/** Promises can't be asked if they are settled, remember the ones seen settling so they are not shown again. */
const settledPromises = new WeakSet<Promise<unknown>>();

/**
 * A busy period starts when something becomes pending and ends when nothing is pending anymore.
 * `delay` and `minDuration` apply to every period, a signal can go through many of them.
 */
export class CgBusyTracker {
  active = signal<boolean>(false);
  /** If the current busy period is still going on. */
  private pending = false;
  private entries = new Map<CgBusyTrackable, TrackedEntry>();
  private delayTimer: Timer | null = null;
  private durationTimer: Timer | null = null;
  private injector = inject(Injector);
  private ngZone = inject(NgZone);

  constructor(private options: () => TrackerOptions) {}

  static isTrackable(thing: unknown): thing is CgBusyTrackable {
    return thing instanceof Promise || thing instanceof Observable || thing instanceof Subscription || isSignal(thing);
  }

  /** Replaces what is tracked. Things which were already tracked are left untouched. */
  track(things: CgBusyTrackable[]): void {
    const next = new Set(things.filter(thing => !!thing));
    next.forEach(thing => {
      if (!CgBusyTracker.isTrackable(thing)) {
        throw new Error('cgBusy expects a Promise, an Observable, a Subscription, a Signal, a number or a boolean');
      }
    });

    this.entries.forEach((entry, thing) => {
      if (!next.has(thing)) {
        this.entries.delete(thing);
        entry.stop();
      }
    });

    const wasPending = this.pending;
    // Without anything left from before, what gets added starts a new period.
    this.pending = wasPending && this.isPending();
    next.forEach(thing => {
      if (!this.entries.has(thing)) {
        this.entries.set(thing, this.watch(thing));
      }
    });
    if (wasPending && !this.isPending() && [...next].some(thing => thing instanceof Observable)) {
      // An async pipe in the content subscribes to the new observable right after this, only then it is known if it is idle.
      queueMicrotask(() => this.update());
    } else {
      this.update();
    }
  }

  destroy(): void {
    this.entries.forEach(entry => entry.stop());
    this.entries.clear();
    this.clearDelay();
    this.clearDuration();
  }

  /** Must not call `update`, the entry is not tracked yet. */
  private watch(thing: CgBusyTrackable): TrackedEntry {
    if (isSignal(thing)) {
      const ref = effect(
        () => {
          thing();
          untracked(() => this.update());
        },
        { injector: this.injector }
      );
      return {
        // Read when needed, the effects of several signals changed together run one after the other.
        get pending() {
          return !!untracked(thing);
        },
        stop: () => ref.destroy()
      };
    }

    const entry = { pending: true, stop: () => undefined as void };
    const setPending = (pending: boolean) => {
      entry.pending = pending;
      this.update();
    };
    const settle = () => setPending(false);

    if (thing instanceof Subscription) {
      entry.pending = !thing.closed;
      if (entry.pending) {
        thing.add(settle);
        entry.stop = () => thing.remove(settle);
      }
    } else if (thing instanceof Observable) {
      // The application may subscribe from a template or a computed, where signals can't be written.
      const { pending, stop } = listenToSubscriptions(thing, value => untracked(() => setPending(value)));
      entry.pending = pending;
      entry.stop = stop;
    } else if (settledPromises.has(thing)) {
      entry.pending = false;
    } else {
      const done = () => {
        settledPromises.add(thing);
        settle();
      };
      // Not `finally`, it returns a promise which rejects as well. Handling errors is up to the application.
      thing.then(done, done);
    }
    return entry;
  }

  private isPending(): boolean {
    return [...this.entries.values()].some(entry => entry.pending);
  }

  private update(): void {
    const wasPending = this.pending;
    this.pending = this.isPending();
    if (!this.pending) {
      this.clearDelay();
    } else if (!wasPending) {
      this.startPeriod();
    }
    this.updateActive();
  }

  private startPeriod(): void {
    if (this.delayTimer !== null) {
      // Something pending was replaced during its delay, starting over could postpone the indicator forever.
      return;
    }
    const { delay, minDuration } = untracked(this.options);
    // Waiting while still visible would make it blink.
    if (delay && !untracked(this.active)) {
      this.delayTimer = this.setTimeout(() => {
        this.delayTimer = null;
        this.startMinDuration(minDuration);
        this.updateActive();
      }, delay);
    } else {
      this.startMinDuration(minDuration);
    }
  }

  private startMinDuration(minDuration: number | undefined): void {
    if (minDuration) {
      this.clearDuration();
      this.durationTimer = this.setTimeout(() => {
        this.durationTimer = null;
        this.updateActive();
      }, minDuration);
    }
  }

  /**
   * Outside of zone.js: it would keep the application unstable while waiting, and server rendering would wait for it.
   * Setting a signal schedules change detection with or without zone.js.
   */
  private setTimeout(callback: () => void, ms: number): Timer {
    return this.ngZone.runOutsideAngular(() => setTimeout(callback, ms));
  }

  private updateActive(): void {
    this.active.set(this.durationTimer !== null || (this.delayTimer === null && this.pending));
  }

  private clearDelay(): void {
    if (this.delayTimer !== null) {
      clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }
  }

  private clearDuration(): void {
    if (this.durationTimer !== null) {
      clearTimeout(this.durationTimer);
      this.durationTimer = null;
    }
  }
}

import type { Observable, Subscription } from 'rxjs';

type Listener = (pending: boolean) => void;

interface ListenedObservable {
  /** Subscriptions made by the application which are still open. */
  open: number;
  listeners: Set<Listener>;
  /** The `subscribe` put on the observable, `null` when the original is in place. */
  replacement: Observable<unknown>['subscribe'] | null;
  restore: () => void;
}

const listened = new WeakMap<Observable<unknown>, ListenedObservable>();

/**
 * Tells when the application has open subscriptions to the observable, without ever subscribing to it.
 * RxJS has no way to observe that, so `subscribe` is replaced on this one instance for as long as somebody listens.
 * Subscriptions made while nobody listens are not seen.
 */
export function listenToSubscriptions(source: Observable<unknown>, listener: Listener): { pending: boolean; stop: () => void } {
  let state = listened.get(source);
  if (!state) {
    state = { open: 0, listeners: new Set(), replacement: null, restore: () => undefined };
    listened.set(source, state);
  }
  const current = state;
  current.listeners.add(listener);
  if (!current.replacement) {
    replaceSubscribe(source, current);
  }
  return {
    pending: current.open > 0,
    stop: () => {
      current.listeners.delete(listener);
      // If somebody replaced `subscribe` on top of ours, restoring would drop their change.
      if (!current.listeners.size && source.subscribe === current.replacement) {
        current.restore();
        current.replacement = null;
      }
    }
  };
}

function replaceSubscribe(source: Observable<unknown>, state: ListenedObservable): void {
  const own = Object.getOwnPropertyDescriptor(source, 'subscribe');
  const original = source.subscribe;
  const notify = (pending: boolean) => state.listeners.forEach(listener => listener(pending));
  const opened = () => {
    state.open++;
    notify(true);
  };
  const closed = () => {
    state.open--;
    // Operators like `retry` close a subscription and open the next one right away, that is not idle.
    queueMicrotask(() => {
      if (!state.open) {
        notify(false);
      }
    });
  };

  state.replacement = function (this: Observable<unknown>, ...args: unknown[]): Subscription {
    const subscription: Subscription = Reflect.apply(original, this, args);
    if (!subscription.closed) {
      opened();
      subscription.add(closed);
    }
    return subscription;
  };
  state.restore = () => {
    if (own) {
      Object.defineProperty(source, 'subscribe', own);
    } else {
      Reflect.deleteProperty(source, 'subscribe');
    }
  };
  Object.defineProperty(source, 'subscribe', { value: state.replacement, configurable: true, writable: true, enumerable: false });
}

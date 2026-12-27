import {
  afterEveryRender,
  AfterRenderRef,
  ComponentRef,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  inputBinding,
  OnChanges,
  OnDestroy,
  OnInit,
  Renderer2,
  SimpleChanges,
  untracked,
  ViewContainerRef
} from '@angular/core';
import { Observable } from 'rxjs';
import { CgBusy } from './cgBusy';
import type { CgBusyOptions } from './cgBusyDefaults';
import { CgBusyDefaults } from './cgBusyDefaults';
import type { CgBusyTrackable } from './cgBusyTracker';
import { CgBusyTracker } from './cgBusyTracker';
import { listenToSubscriptions } from './observableListener';

type CgBusyInput = boolean | number | CgBusyTrackable | CgBusyTrackable[];

@Directive({
  selector: '[cgBusy]',
  exportAs: 'cgBusy'
})
export class CgBusyDirective implements OnChanges, OnInit, OnDestroy {
  cgBusy = input.required<CgBusyInput, CgBusyInput>({
    transform: value => {
      this.listenEarly(value);
      return value;
    }
  });
  cgBusyConfig = input<CgBusyOptions>();
  $options = computed<CgBusyOptions>(() => {
    const config = Object.entries(this.cgBusyConfig() ?? {}).filter(([, value]) => value !== undefined);
    return { ...this.defaultOptions, ...Object.fromEntries(config) };
  });
  tracker: CgBusyTracker = new CgBusyTracker(this.$options);
  componentRef: ComponentRef<CgBusy>;
  private injector = inject(Injector);
  private stopListeningEarly: () => void = () => undefined;
  private viewContainer = inject(ViewContainerRef);
  private defaultOptions = inject(CgBusyDefaults);
  private renderer = inject(Renderer2);
  /** A comment when the directive is on an `ng-container`. */
  private el = inject<ElementRef<Element | Comment>>(ElementRef);

  constructor() {
    this.componentRef = this.viewContainer.createComponent(CgBusy, {
      bindings: [inputBinding('tracker', () => this.tracker), inputBinding('options', this.$options)]
    });
    effect(() => {
      const active = this.tracker.active();
      const element = this.el.nativeElement;
      // Not a host binding, those throw on an ng-container.
      if (element.nodeType === 1) {
        if (active) {
          this.renderer.setAttribute(element, 'aria-busy', 'true');
        } else {
          this.renderer.removeAttribute(element, 'aria-busy');
        }
      }
    });
    effect(onCleanup => {
      // The parent may have changed its position since init, or be missing until projected content gets rendered.
      if (this.tracker.active() && !this.positionParent()) {
        const retry = untracked(() => this.positionParentWhenRendered());
        onCleanup(() => retry.destroy());
      }
    });
  }

  /** Not an effect, those run after an async pipe in the content of the element already subscribed. */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['cgBusy']) {
      try {
        this.tracker.track(this.toTrackables(this.cgBusy()));
      } finally {
        this.stopListeningEarly();
      }
    }
  }

  ngOnInit(): void {
    if (this.el.nativeElement.isConnected) {
      this.positionParent();
    }
  }

  ngOnDestroy(): void {
    this.stopListeningEarly();
    this.tracker.destroy();
    this.componentRef.destroy();
  }

  /**
   * An async pipe in a later binding of the same element subscribes before `ngOnChanges`.
   * Tracking has to wait until then because the options may not be set yet, but the subscription must not be missed.
   */
  private listenEarly(cgBusy: CgBusyInput): void {
    this.stopListeningEarly();
    const stops = this.toTrackables(cgBusy)
      .filter(thing => thing instanceof Observable)
      .map(thing => listenToSubscriptions(thing, () => undefined).stop);
    this.stopListeningEarly = () => stops.splice(0).forEach(stop => stop());
  }

  private toTrackables(cgBusy: CgBusyInput): CgBusyTrackable[] {
    if (typeof cgBusy === 'boolean' || typeof cgBusy === 'number') {
      // Busy until the input changes.
      return cgBusy ? [new Promise<never>(() => undefined)] : [];
    }
    return Array.isArray(cgBusy) ? cgBusy : [cgBusy];
  }

  /** The overlay is absolutely positioned inside the parent, which has to be a positioned element. */
  private positionParent(): boolean {
    const parent = this.el.nativeElement.parentElement;
    if (!parent) {
      return false;
    }
    const position = parent.ownerDocument.defaultView?.getComputedStyle?.(parent).position;
    if (!position || position === 'static') {
      this.renderer.setStyle(parent, 'position', 'relative');
    }
    return true;
  }

  private positionParentWhenRendered(): AfterRenderRef {
    const ref: AfterRenderRef = afterEveryRender(
      {
        write: () => {
          if (this.positionParent()) {
            ref.destroy();
          }
        }
      },
      { injector: this.injector }
    );
    return ref;
  }
}

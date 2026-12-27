import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  NgZone,
  signal,
  viewChild,
  ViewEncapsulation
} from '@angular/core';
import type { CgBusyOptions } from './cgBusyDefaults';
import { CgBusyTracker } from './cgBusyTracker';

/** Lines and blocks, among the elements Angular's sanitizer keeps: their words have to be kept apart when read as text. */
const BREAKS =
  /^(BR|HR|P|DIV|LI|UL|OL|DL|DT|DD|H[1-6]|TABLE|CAPTION|THEAD|TBODY|TFOOT|TR|TD|TH|BLOCKQUOTE|PRE|SECTION|ARTICLE|ASIDE|NAV|MAIN|HEADER|FOOTER|ADDRESS|FIGURE|FIGCAPTION|DETAILS|SUMMARY|CENTER)$/;
const INTERACTIVE = 'a[href], area[href], button, input, select, textarea, summary, audio[controls], video[controls], [tabindex], [contenteditable]';

@Component({
  templateUrl: './cgBusy.html',
  styleUrls: ['./cgBusy.css'],
  selector: 'cg-busy',
  encapsulation: ViewEncapsulation.None,
  imports: [NgTemplateOutlet]
})
export class CgBusy {
  options = input.required<CgBusyOptions>();
  tracker = input.required<CgBusyTracker>();
  /**
   * Screen readers only announce changes inside a live region they already know, so it starts empty.
   * Filled in the same task it would count as initial content, the delay is the one of Angular CDK's LiveAnnouncer.
   */
  private rendered = signal(false);
  /** The message as text: an HTML message would put a second, invisible copy of its links on the page. */
  private messageText = signal('');
  /** Links or buttons in the message: its visible copy has to stay available to screen readers. */
  protected messageInteractive = signal(false);
  protected status = computed(() => (this.rendered() && this.tracker().active() ? this.messageText() : ''));
  /**
   * The message is parsed by Angular's [innerHTML] binding, which sanitizes it and works with Trusted Types,
   * into a <template>: its content is inert, nothing in it runs or loads.
   */
  private message = viewChild.required<ElementRef<HTMLTemplateElement>>('message');
  private destroyRef = inject(DestroyRef);
  private ngZone = inject(NgZone);

  constructor() {
    afterNextRender(() => {
      const timer = this.ngZone.runOutsideAngular(() => setTimeout(() => this.rendered.set(true), 100));
      this.destroyRef.onDestroy(() => clearTimeout(timer));
    });
    afterRenderEffect(() => {
      this.options();
      const content = this.message().nativeElement.content;
      this.messageText.set(toText(content).replace(/\s+/g, ' ').trim());
      this.messageInteractive.set(!!content.querySelector(INTERACTIVE));
    });
  }
}

/** The text a screen reader would read. */
function toText(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return node.textContent ?? '';
  }
  if (!(node instanceof Element)) {
    return Array.from(node.childNodes, toText).join('');
  }
  if (node.getAttribute('aria-hidden') === 'true' || node.hasAttribute('hidden')) {
    return '';
  }
  if (node.tagName === 'IMG') {
    return ` ${node.getAttribute('alt') ?? ''} `;
  }
  const text = Array.from(node.childNodes, toText).join('');
  return BREAKS.test(node.tagName) ? ` ${text} ` : text;
}

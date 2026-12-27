# angular-busy2 [Live Demo](https://tiberiuzuld.github.io/angular-busy)

[![npm version](https://badge.fury.io/js/angular-busy2.svg)](https://badge.fury.io/js/angular-busy2)
![Node CI](https://github.com/tiberiuzuld/angular-busy/workflows/Node%20CI/badge.svg)
[![downloads](https://img.shields.io/npm/dm/angular-busy2.svg)](https://www.npmjs.com/package/angular-busy2)
[![Donate](https://img.shields.io/badge/Donate-PayPal-green.svg)](https://www.paypal.me/tiberiuzuld)

> Show busy/loading indicators on Signal, Observable, Subscription, Promise, Boolean, Number

### For [AngularJS 1 branch 1.x](https://github.com/tiberiuzuld/angular-busy/tree/1.x)

## Getting Started

Install with npm.

```bash
npm install angular-busy2 --save
```

## Standalone import directive

```typescript
import { CgBusyDirective } from 'angular-busy2';

@Component({
  imports: [CgBusyDirective]
})
```

## Options

The `[cgBusy]` directive expects any Signal, Observable, Subscription, Promise, Boolean, Number and optional `[cgBusyConfig]`
configuration object.

In other words. You may do this:

```html

<div [cgBusy]="promise"></div>
```

or this:

```html

<div [cgBusy]="promise"
     [cgBusyConfig]="{templateRef: customTemplate, message:message, backdrop:backdrop, delay:delay, minDuration:minDuration}"></div>
```

* `promise` - Required. The Signal/promise/Observables (or array of Signal/promises/Observables) that will cause the busy indicator to
  show. Also supports boolean and numbers (truthy values will show loading...)
  * A Signal shows the indicator every time its value is truthy.
  * A Promise shows the indicator until it resolves or rejects. Handle its errors in your application, browsers don't report a
    rejected Promise as unhandled once it is passed to the directive.
  * An Observable is never subscribed to by the directive. It listens in on the subscriptions your application makes, directly, with
    the `async` pipe or through `.pipe(...)`, and shows the indicator until they complete, fail or are unsubscribed.
    To do so it replaces `subscribe` on that Observable instance while it is bound.
    Subscriptions made before the directive received the Observable are not seen. Pass the Subscription instead,
    `this.busy = request.subscribe()`, when the Observable is subscribed:
    * in the code that hands it to the directive, e.g. `this.busy = request; request.subscribe()` in a click handler,
      a constructor or `ngOnInit`;
    * by `toSignal(request)`, which subscribes right away;
    * by an `async` pipe before `[cgBusy]` in the template, or around it: `@if (request | async)` subscribes before the
      element with `[cgBusy]` exists.

    A frozen Observable (`Object.freeze`) can't be listened to: it is ignored, with a warning in the console.
* `message` - Optional. Defaults to 'Please Wait...'. The message to show in the indicator. This value may be updated
  while the promise is active. The indicator will reflect the updated values as they're changed.
* `backdrop` - Optional. Boolean, default is true. If true a faded backdrop will be shown behind the progress indicator.
* `templateRef` - Optional. If provided, the given template will be shown in place of the default progress indicator
  template.
* `delay` - Optional. The amount of time to wait until showing the indicator. Defaults to 0. Specified in milliseconds.
* `minDuration` - Optional. The amount of time to keep the indicator showing even if the promise was resolved quicker.
  Defaults to 0. Specified in milliseconds.
  * With a Signal, `delay` and `minDuration` apply every time the value turns truthy.
* `wrapperClass` - Optional. The name(s) of the CSS classes to be applied to the wrapper element of the busy
  sign/animation. Defaults to `''`. Typically only useful if you wish to apply different positioning to the
  animation.

## Accessibility

* While busy, the element with `[cgBusy]` gets `aria-busy="true"`; an `ng-container` has no element to carry it.
* The `message` is announced to screen readers, as plain text, by a live region (`role="status"`) next to the element.
  The copy of the message in the default template is hidden from screen readers so it is not read twice, unless the message
  has links or buttons.
  With your own `templateRef`, the `message` is still announced: hide a copy of it in your template with `aria-hidden="true"`,
  and don't add another live region.
* The indicator fades in and out, unless the user prefers reduced motion. Firefox doesn't fade it out yet, nor any browser with
  CSS that forces `[hidden] { display: none !important }`, as Bootstrap and Tailwind do. While hidden, it has the `hidden`
  attribute: it can't be seen, clicked or focused, unless a `wrapperClass` sets `display`, which keeps it rendered.

## Overriding Defaults options via BUSY_OPTIONS
For every omitted option in the supplied `CgBusyOptions` the libraries default value will be used.

```typescript
import { BUSY_OPTIONS, CgBusyOptions } from 'angular-busy2';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: BUSY_OPTIONS,
      useValue: {
        minDuration: 100
      } as CgBusyOptions
    }
  ]
};
```

## Overriding Defaults via service

The default values for `message`, `backdrop`, `templateRef`, `delay`, `minDuration` and `wrapperClass` may also be
changed on the `CgBusyDefaults` service. A `[cgBusy]` reads them when it is first rendered, and again when its
`[cgBusyConfig]` changes: change them before, for example in the constructor of your root component.

```typescript
import { afterNextRender, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { CgBusyDefaults } from 'angular-busy2';

@Component({
  /* ... */
})
export class App {
  private busyDefaults = inject(CgBusyDefaults);
  private customTemplate = viewChild.required<TemplateRef<unknown>>('customTemplate');

  constructor() {
    this.busyDefaults.delay = 500;
    // A template exists once the view is rendered: it is used by every [cgBusy] created after that, e.g. on other routes.
    // To use it in the same view, pass it with [cgBusyConfig]="{ templateRef: customTemplate }" instead.
    afterNextRender(() => (this.busyDefaults.templateRef = this.customTemplate()));
  }
}
```

```html
<ng-template #customTemplate let-options="options">
  <div class="custom-template">
    <div class="custom-message" [innerHtml]="options.message" aria-hidden="true"></div>
  </div>
</ng-template>
```

Only the values you'd like overridden need to be specified.

## Development

```bash
npm start                                # builds the library and serves the demo
npm test                                 # unit tests
npm run test:zone                        # unit tests of an application with zone.js
npx playwright install chromium firefox  # once, downloads the browsers for the e2e tests
npm run e2e                              # builds the library and runs the e2e tests against the demo
```

The demo uses the library from `dist`, built by `npm start` and `npm run e2e`. Its unit tests use the sources.

> Fork from original angular-busy (cgBusy) https://github.com/cgross/angular-busy  

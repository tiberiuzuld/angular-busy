import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { renderApplication } from '@angular/platform-server';
import { CgBusyDirective } from './cgBusy.directive';

@Component({
  selector: 'cg-server-app',
  imports: [CgBusyDirective],
  template: `<section><div [cgBusy]="busy" [cgBusyConfig]="{ delay: 50, minDuration: 5000 }">Content</div></section>`
})
class ServerApp {
  busy = new Promise(resolve => setTimeout(resolve, 100));
}

// Server side rendering, with the DOM emulation of @angular/platform-server.
describe('CgBusyDirective on the server', () => {
  // Without zone.js the timers never hold up rendering, cgBusy.zone.spec.ts tests that with zone.js.
  it('renders, with an empty live region', async () => {
    const html = await renderApplication(
      (context: BootstrapContext) => bootstrapApplication(ServerApp, { providers: [provideZonelessChangeDetection()] }, context),
      { document: '<html><head></head><body><cg-server-app></cg-server-app></body></html>', url: '/' }
    );
    expect(html).toContain('Content');
    expect(html).toContain('class="cg-busy');
    expect(html).toMatch(/role="status"[^>]*><\/div>/);
  });
});

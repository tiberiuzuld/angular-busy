import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('shows the busy indicator until the demo request finishes', async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const overlay = fixture.nativeElement.querySelector('.cg-busy') as HTMLElement;
    expect(overlay.hidden).toBe(true);

    fixture.nativeElement.querySelector('button[type=submit]').click();
    await vi.waitFor(() => expect(overlay.hidden).toBe(false));

    TestBed.inject(HttpTestingController).expectOne('https://httpbin.org/delay/3').flush({});
    await vi.waitFor(() => expect(overlay.hidden).toBe(true));
  });
});

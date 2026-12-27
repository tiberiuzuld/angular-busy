import { expect, Locator, Page, test } from '@playwright/test';

let overlay: Locator;
let requests: number;
let errors: string[];
let respond: (status?: number) => void;

/** Busy, and faded in. */
async function expectBusy() {
  await expect(overlay).toBeVisible();
  await expect(overlay).toHaveCSS('opacity', '1');
}

/** When the overlay got shown and hidden, in milliseconds after the click on Demo, measured in the page. */
async function busyPeriods(page: Page, count: number): Promise<{ shown: number; hidden: number }[]> {
  await expect
    .poll(() => page.evaluate(() => (window as unknown as { cgEvents: unknown[] }).cgEvents.length), { timeout: 15_000 })
    .toBeGreaterThanOrEqual(1 + 2 * count);
  const events = await page.evaluate(() => (window as unknown as { cgEvents: { type: string; time: number }[] }).cgEvents);
  const click = events.find(event => event.type === 'click')!.time;
  const changes = events.filter(event => event.type !== 'click');
  const periods = [];
  for (let i = 0; i < count; i++) {
    expect(changes[2 * i].type).toBe('shown');
    expect(changes[2 * i + 1].type).toBe('hidden');
    periods.push({ shown: changes[2 * i].time - click, hidden: changes[2 * i + 1].time - click });
  }
  return periods;
}

async function run(page: Page, type: string, options: { delay?: number; minDuration?: number } = {}) {
  await page.getByLabel('Delay (ms)').fill(String(options.delay ?? 0));
  await page.getByLabel('Min Duration (ms)').fill(String(options.minDuration ?? 0));
  await page.locator('#promiseType').click();
  await page.getByRole('option', { name: type, exact: true }).click();
  await page.getByRole('button', { name: 'Demo' }).click();
}

test.beforeEach(async ({ page }) => {
  requests = 0;
  errors = [];
  const response = new Promise<number>(resolve => (respond = (status = 200) => resolve(status)));
  page.on('pageerror', error => errors.push(error.message));
  // Angular reports errors of change detection, effects and listeners to the console.
  page.on('console', message => {
    // Not the fonts blocked below, nor the failed requests of the tests.
    if (message.type() === 'error' && !/^Failed to load resource|fonts\.(googleapis|gstatic)\.com|downloadable font/.test(message.text())) {
      errors.push(message.text());
    }
  });
  // The production build inlines the font CSS, the font files are still loaded.
  await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  await page.route('https://httpbin.org/**', async route => {
    requests++;
    await route.fulfill({ status: await response, json: {}, headers: { 'access-control-allow-origin': '*' } });
  });
  await page.goto('/');
  overlay = page.locator('.cg-busy');
  await expect(overlay).toHaveCount(1);
  await expect(overlay).toHaveAttribute('hidden', '');
  await expect(overlay).toBeHidden();
  // Records the clicks on Demo and every change of the overlay, with the clock of the page.
  await overlay.evaluate((element: HTMLElement) => {
    const events: { type: string; time: number }[] = [];
    (window as unknown as { cgEvents: unknown[] }).cgEvents = events;
    document.addEventListener(
      'click',
      event => {
        if ((event.target as HTMLElement).closest('button[type=submit]')) {
          events.splice(0, events.length, { type: 'click', time: performance.now() });
        }
      },
      true
    );
    let hidden = true;
    new MutationObserver(() => {
      if (element.hidden !== hidden) {
        hidden = !hidden;
        events.push({ type: hidden ? 'hidden' : 'shown', time: performance.now() });
      }
    }).observe(element, { attributeFilter: ['hidden'] });
  });
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

for (const type of ['Promise', 'Observable', 'Subscription']) {
  test(`${type}: is busy until the request finishes`, async ({ page }) => {
    await run(page, type);
    await expectBusy();
    respond();
    await expect(overlay).toBeHidden();
    expect(requests).toBe(1);
  });
}

for (const type of ['Promise', 'Observable']) {
  test(`${type}: hides when the request fails`, async ({ page }) => {
    await run(page, type);
    await expect(overlay).toBeVisible();
    respond(500);
    await expect(overlay).toBeHidden();
  });
}

test('Signal: is busy while truthy', async ({ page }) => {
  await run(page, 'Signal');
  await expect(overlay).toBeVisible();
  await expect(overlay).toBeHidden();
});

test('Signal: can be used again', async ({ page }) => {
  for (let i = 0; i < 2; i++) {
    await run(page, 'Signal');
    await expect(overlay).toBeVisible();
    await expect(overlay).toBeHidden();
  }
});

// The demo signal turns truthy 3 seconds after the click, and falsy 3 seconds later.
test('Signal Delayed: stays idle until truthy, even with a minDuration', async ({ page }) => {
  await run(page, 'Signal Delayed', { minDuration: 4000 });
  const [period] = await busyPeriods(page, 1);
  expect(period.shown).toBeGreaterThanOrEqual(2900);
  // Truthy for 3 seconds, minDuration keeps it for one more.
  expect(period.hidden - period.shown).toBeGreaterThanOrEqual(3900);
  expect(period.hidden - period.shown).toBeLessThan(5500);
});

test('Signal Delayed: applies the delay once truthy', async ({ page }) => {
  await run(page, 'Signal Delayed', { delay: 1500 });
  const [period] = await busyPeriods(page, 1);
  expect(period.shown).toBeGreaterThanOrEqual(4400);
  expect(period.hidden - period.shown).toBeGreaterThan(1000);
  expect(period.hidden - period.shown).toBeLessThan(2500);
});

for (const type of ['Number', 'Boolean']) {
  test(`${type}: toggles with the value`, async ({ page }) => {
    await run(page, type);
    await expect(overlay).toBeVisible();
    // The form is not covered by the overlay.
    await run(page, type === 'Number' ? 'Number `falsy`' : 'Boolean false');
    await expect(overlay).toBeHidden();
  });
}

test('updates message, backdrop and template while busy', async ({ page }) => {
  await run(page, 'Boolean');
  await page.getByLabel('Message').fill('Working');
  await expect(overlay.locator('.cg-busy-default-text')).toHaveText('Working');
  await page.getByLabel('Show Backdrop').uncheck();
  await expect(overlay.locator('.cg-busy-backdrop')).toBeHidden();
  await page.getByLabel('Show Custom Template').check();
  await expect(overlay.locator('.custom-message')).toHaveText('Working');
  await expect(overlay).toBeVisible();
});

test('announces the message in a live region outside of the busy element', async ({ page }) => {
  await run(page, 'Boolean');
  const status = page.locator('.cg-busy-status');
  await expect(status).toHaveText('Please Wait...');
  await expect(page.locator('[aria-busy=true] .cg-busy-status')).toHaveCount(0);
  await expect(page.locator('[aria-busy=true]')).toHaveCount(1);
  await run(page, 'Boolean false');
  await expect(status).toHaveText('');
});

test('covers exactly the parent element', async ({ page }) => {
  await run(page, 'Boolean');
  const box = await overlay.boundingBox();
  expect(box).toEqual(await overlay.locator('xpath=../..').boundingBox());
});

test('fades in and out', async ({ page, browserName }) => {
  // Firefox can't transition display yet, see the note in cgBusy.css.
  await fadesInAndOut(page, browserName === 'firefox' ? 'in ' : 'in out');
});

test('shows and hides, without fading out, with CSS for [hidden] as in Bootstrap and Tailwind', async ({ page }) => {
  await page.addStyleTag({ content: '[hidden] { display: none !important; }' });
  await run(page, 'Boolean');
  await expect(overlay).toBeVisible();
  await run(page, 'Boolean false');
  await expect(overlay).toBeHidden();
});

async function fadesInAndOut(page: Page, faded: string) {
  await overlay.evaluate((element: HTMLElement) => {
    element.addEventListener('transitionend', event => {
      if (event.target === element && event.propertyName === 'opacity') {
        element.dataset['faded'] = (element.dataset['faded'] ?? '') + (element.hidden ? 'out' : 'in ');
      }
    });
  });
  await run(page, 'Boolean');
  await expect(overlay).toHaveAttribute('data-faded', 'in ');
  await run(page, 'Boolean false');
  await expect(overlay).toBeHidden();
  await expect(overlay).toHaveAttribute('data-faded', faded);
}

test('announces with Trusted Types enforced', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Trusted Types are only in Chromium');
  await page.route('/', async route => {
    const response = await route.fetch();
    const policy = `<meta http-equiv="Content-Security-Policy" content="require-trusted-types-for 'script'; trusted-types angular angular#bundler">`;
    await route.fulfill({ response, body: (await response.text()).replace('<head>', `<head>${policy}`) });
  });
  await page.goto('/');
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
  await page.getByLabel('Message').fill('<b>Saving</b><br>please wait');
  await run(page, 'Boolean');
  await expect(page.locator('.cg-busy-status')).toHaveText('Saving please wait');
});

for (const height of [200, 20]) {
  test(`does not make a scrollable parent of ${height}px overflow while idle`, async () => {
    await doesNotOverflow(height);
  });
}

async function doesNotOverflow(height: number) {
  const overflow = await overlay.evaluate((element: HTMLElement, height: number) => {
    const parent = element.parentElement!.parentElement!;
    parent.style.cssText += `height: ${height}px; overflow: auto; flex: none;`;
    const content = parent.firstElementChild as HTMLElement;
    content.style.cssText += 'height: 100%; overflow: hidden;';
    return parent.scrollHeight - parent.clientHeight;
  }, height);
  expect(overflow).toBe(0);
}

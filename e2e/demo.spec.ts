import { expect, Locator, Page, test } from '@playwright/test';

let overlay: Locator;
let requests: number;
let errors: string[];
let respond: (status?: number) => void;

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
  await page.route('https://fonts.googleapis.com/**', route => route.abort());
  await page.route('https://httpbin.org/**', async route => {
    requests++;
    await route.fulfill({ status: await response, json: {}, headers: { 'access-control-allow-origin': '*' } });
  });
  await page.goto('/');
  overlay = page.locator('.cg-busy');
  await expect(overlay).toBeHidden();
});

for (const type of ['Promise', 'Observable', 'Subscription']) {
  test(`${type}: is busy until the request finishes`, async ({ page }) => {
    await run(page, type);
    await expect(overlay).toBeVisible();
    respond();
    await expect(overlay).toBeHidden();
    expect(requests).toBe(1);
    expect(errors).toEqual([]);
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

test('Signal Delayed: stays idle until truthy, even with a minDuration', async ({ page }) => {
  await run(page, 'Signal Delayed', { minDuration: 4000 });
  await page.waitForTimeout(1000);
  await expect(overlay).toBeHidden();
  await expect(overlay).toBeVisible();
  // Truthy for 3 seconds, minDuration keeps it for one more.
  await page.waitForTimeout(3300);
  await expect(overlay).toBeVisible();
  await expect(overlay).toBeHidden();
});

test('Signal Delayed: applies the delay once truthy', async ({ page }) => {
  await run(page, 'Signal Delayed', { delay: 1500 });
  await page.waitForTimeout(3500);
  await expect(overlay).toBeHidden();
  await expect(overlay).toBeVisible();
  await expect(overlay).toBeHidden();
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

test('covers exactly the parent element', async ({ page }) => {
  await run(page, 'Boolean');
  const box = await overlay.boundingBox();
  expect(box).toEqual(await overlay.locator('xpath=../..').boundingBox());
});

test('fades in and out', async ({ page }) => {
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
  await expect(overlay).toHaveAttribute('data-faded', 'in out');
  await expect(overlay).toBeHidden();
});

test('does not make a scrollable parent overflow while idle', async () => {
  const overflow = await overlay.evaluate((element: HTMLElement) => {
    const parent = element.parentElement!.parentElement!;
    parent.style.cssText += 'height: 200px; overflow: auto; flex: none;';
    const content = parent.firstElementChild as HTMLElement;
    content.style.cssText += 'height: 100%; overflow: hidden;';
    return parent.scrollHeight - parent.clientHeight;
  });
  expect(overflow).toBe(0);
});

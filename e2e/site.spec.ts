import { expect, test, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

const ready = (page: Page) => expect(page.locator('astro-island[ssr]')).toHaveCount(0);

test('recovery timeline answers for the chosen treatment and day, by keyboard', async ({ page }) => {
  await page.goto('./');
  const slider = page.getByRole('slider', { name: 'Days after your visit' });
  await slider.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]', { has: slider })).toHaveCount(0);
  await expect(slider).toHaveAttribute('aria-valuetext', 'Day 1: Tight');
  await slider.press('ArrowRight');
  await expect(page.getByRole('heading', { name: 'Day 3. Flaking' })).toBeVisible();
  await page.getByRole('combobox', { name: 'Treatment' }).selectOption('Wrinkle relaxer');
  await expect(page.getByRole('heading', { name: 'Day 3. First changes' })).toBeVisible();
  await slider.press('End');
  await expect(slider).toHaveAttribute('aria-valuetext', 'Day 14: Review visit');
  await expect(page.getByText('Everyone heals differently.')).toBeVisible();
});

test('results are labelled placeholders, and the comparison works by keyboard', async ({ page }) => {
  await page.goto('./');
  const slider = page.getByRole('slider', { name: 'Compare the two photo placeholders' });
  await slider.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]', { has: slider })).toHaveCount(0);
  await slider.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuetext', '55% your first photo');
  await expect(page.getByText('photos go here, with written consent')).toBeVisible();
});

test('filters show a count, an honest empty result and a way back', async ({ page }) => {
  await page.goto('./treatments/');
  await ready(page);
  const main = page.getByRole('main');
  await expect(main.getByRole('status')).toHaveText('8 of 8 treatments');
  await page.getByLabel('I want to ask about').selectOption('Uneven tone');
  await expect(main.getByRole('status')).toHaveText('3 of 8 treatments');
  await page.getByLabel('Recovery').selectOption('A day or so');
  await expect(main.getByRole('status')).toHaveText('0 of 8 treatments');
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(main.getByRole('status')).toHaveText('8 of 8 treatments');
});

test('a shortlist grows across pages and stops at five', async ({ page }) => {
  await page.goto('./treatments/light-peel/');
  await ready(page);
  await page.getByRole('button', { name: 'Add to shortlist: Light chemical peel' }).click();
  await page.getByRole('link', { name: 'All treatments' }).click();
  await ready(page);
  await expect(page.getByRole('button', { name: 'On your shortlist: Light chemical peel' })).toBeVisible();
  for (const name of ['Wrinkle relaxer', 'Dermal filler', 'Microneedling', 'Hydrating facial', 'Medical skincare plan']) {
    await page.getByRole('button', { name: `Add to shortlist: ${name}` }).click();
  }
  await expect(page.getByText('Five is the most you can bring')).toBeVisible();
  await expect(page.getByRole('button', { name: /^On your shortlist/ })).toHaveCount(5);
});

test('consultation demo: checks each step, sends nothing and saves nothing', async ({ page }) => {
  await page.goto('./consultation/?t=light-peel,microneedling');
  const requests: string[] = [];
  page.on('request', (r) => requests.push(`${r.method()} ${r.url()} ${r.postData() ?? ''}`));
  const next = page.getByRole('button', { name: 'Continue' });

  await expect(page.getByText('Please don\u2019t include medical details here.')).toBeVisible();
  await next.click();
  await expect(page.getByRole('alert')).toHaveText('Choose a day to continue.');
  const days = page.getByRole('radio');
  await expect(days).toHaveCount(15);
  await expect(page.getByText(/^(Sunday|Monday),/)).toHaveCount(0);
  await days.first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(days.nth(1)).toBeChecked();
  await next.click();

  await expect(page.getByRole('heading', { name: 'Morning or afternoon?' })).toBeFocused();
  await next.click();
  await expect(page.getByRole('alert')).toHaveText('Choose morning or afternoon to continue.');
  await page.getByRole('radio', { name: 'Afternoon' }).check({ force: true });
  await next.click();

  await page.getByLabel('First name').fill('   ');
  await next.click();
  await expect(page.getByRole('alert')).toHaveText('Add a first name to continue.');
  await page.getByLabel('First name').fill('Zephyrine');
  await page.keyboard.press('Enter');

  await expect(page.getByRole('heading', { name: 'Does this look right?' })).toBeFocused();
  await page.getByRole('button', { name: 'Remove Microneedling' }).click();
  await expect(page).toHaveURL(/\?t=light-peel$/);
  await page.getByRole('button', { name: 'Finish demo' }).click();
  await expect(page.getByText('nothing was booked')).toBeVisible();
  await expect(page.getByText(/Zephyrine, you asked for .+ in the afternoon/)).toBeVisible();

  expect(requests.filter((r) => /Zephyrine|POST/i.test(r))).toEqual([]);
  expect(page.url()).not.toContain('Zephyrine');
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length)).toBe(0);
});

test('pitch mode: the name survives every page and the invented doctor disappears', async ({ page }) => {
  const name = "Dr. O'Neil & Co";
  const ribbon = `Concept for ${name} by Surabhi Gupta. Not their official website.`;
  const check = async () => {
    await expect(page.getByText(ribbon)).toBeInViewport();
    await expect(page.getByRole('banner').getByRole('link', { name, exact: true })).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(name.replace('.', '\\.')));
    await expect(page.locator('body')).not.toContainText('Pearl & Poise');
    await expect(page.locator('body')).not.toContainText('Vale');
  };
  await page.goto(`./?for=${encodeURIComponent(name)}`);
  await check();
  await expect(page.getByRole('heading', { name: 'Your lead clinician' })).toBeVisible();

  await page.getByRole('link', { name: 'Treatments', exact: true }).click();
  await ready(page);
  await check();
  await page.getByRole('button', { name: 'Add to shortlist: Microneedling' }).click();
  await page.getByRole('link', { name: 'Microneedling' }).click();
  await check();
  await page.getByRole('banner').getByRole('link', { name: 'Book a consultation' }).click();
  await check();
  await expect(page.getByRole('button', { name: 'Remove Microneedling' })).toBeVisible();
  await page.getByRole('link', { name: 'Explore by area' }).click();
  await check();
});

test('a bad or over-long pitch name falls back to the sample brand', async ({ page }) => {
  let ran = false;
  page.on('dialog', (d) => { ran = true; void d.dismiss(); });
  for (const bad of ['<script>alert(1)</script>', '<img src=x onerror=alert(1)>', 'a'.repeat(41)]) {
    await page.goto(`./?for=${encodeURIComponent(bad)}`);
    await expect(page.getByRole('banner').getByRole('link', { name: 'Pearl & Poise Aesthetics' })).toBeVisible();
    await expect(page.getByText('Sample site by Surabhi Gupta')).toBeVisible();
  }
  expect(ran).toBe(false);
});

test('the longest pitch name fits the narrowest phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const name of ['W'.repeat(40), 'Northern Lakes Dermatology & Skin Center']) {
    for (const path of ['./', './consultation/']) {
      await page.goto(`${path}?for=${encodeURIComponent(name)}`);
      await expect(page.getByRole('banner').getByRole('link', { name })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  }
});

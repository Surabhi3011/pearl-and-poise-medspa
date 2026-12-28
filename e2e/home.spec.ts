import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const settled = (page: Page) => page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'));

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

async function openGuide(page: Page) {
  await page.goto('./');
  await page.locator('#guide').scrollIntoViewIfNeeded();
  // The island is ready once Astro removes its `ssr` marker.
  await expect(page.locator('#guide astro-island')).not.toHaveAttribute('ssr');
  return page.locator('#guide');
}

test('every page is labelled as a sample and stays out of search', async ({ page }) => {
  for (const path of ['./', './consultation/', './treatments/', './treatments/light-peel/', './nowhere/']) {
    await page.goto(path);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
    await expect(page.getByText('Sample site by Surabhi Gupta')).toBeInViewport();
    await page.keyboard.press('End');
    await expect(page.getByText('Sample site by Surabhi Gupta')).toBeInViewport();
  }
});

test('keyboard alone goes from an area to a consultation, without losing focus', async ({ page }) => {
  const guide = await openGuide(page);
  const press = async (name: string) => {
    const button = guide.getByRole('button', { name, exact: true });
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  };
  await press('Cheeks');
  await press('Uneven tone');
  await expect(guide.getByRole('status')).toHaveText('Uneven tone: 3 often considered.');
  await expect(guide.getByText('Sample information. A clinician must confirm it before publishing.')).toBeVisible();
  const add = guide.getByRole('button', { name: 'Add to shortlist: Light chemical peel' });
  await add.focus();
  await page.keyboard.press('Enter');
  await expect(guide.getByRole('button', { name: 'On your shortlist: Light chemical peel' })).toBeFocused();
  await expect(guide.getByRole('status')).toHaveText('Light chemical peel added. 1 on your shortlist.');

  await guide.getByRole('link', { name: 'Take it to a consultation' }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/consultation\/\?t=light-peel$/);
  await expect(page.getByRole('main').getByRole('listitem')).toContainText(['Light chemical peel']);

  await page.getByRole('link', { name: 'Explore by area' }).click();
  await expect(page.locator('#guide').getByText('1 on your shortlist')).toBeVisible();
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length)).toBe(0);
});

test('the drawing and the list are the same control', async ({ page }) => {
  const guide = await openGuide(page);
  for (const name of ['Forehead', 'Around the eyes', 'Cheeks', 'Lips', 'Jaw and chin', 'Neck']) {
    await guide.getByRole('button', { name: `${name}, on the drawing` }).click();
    await expect(guide.getByRole('button', { name, exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(guide.getByText('What would you like to ask about?')).toBeInViewport();
  }
});

test('a question with no match offers a conversation, never an empty panel', async ({ page }) => {
  const guide = await openGuide(page);
  await guide.getByRole('button', { name: 'Around the eyes', exact: true }).click();
  await guide.getByRole('button', { name: 'Shadows under my eyes' }).click();
  await expect(guide.getByRole('heading', { name: 'This one starts with a conversation' })).toBeVisible();
  await expect(guide.getByRole('link', { name: /what the consultation is for/ })).toBeVisible();
});

test('a tampered shortlist address shows nothing unexpected', async ({ page }) => {
  await page.goto('./consultation/?t=<script>alert(1)</script>,nope');
  await expect(page.getByText('You haven\u2019t chosen any treatments')).toBeVisible();
});

test('passes axe before and after a choice', async ({ page }) => {
  const guide = await openGuide(page);
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  await guide.getByRole('button', { name: 'Cheeks', exact: true }).click();
  await guide.getByRole('button', { name: 'Uneven tone' }).click();
  await guide.getByRole('button', { name: 'Add to shortlist: Light chemical peel' }).click();
  await page.evaluate(() => scrollTo(0, 0)); // clear of the sticky ribbon, which axe counts as covering a button
  await settled(page);
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations).toEqual([]);
  for (const path of ['./consultation/', './treatments/', './treatments/microneedling/', './nowhere/']) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
    expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations, path).toEqual([]);
  }
});

test('no sideways scrolling, and guide buttons are at least 44 px', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['./treatments/', './treatments/laser-hair-reduction/', './consultation/', './nowhere/']) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${path} at ${width}px`).toBeLessThanOrEqual(width);
    }
    const guide = await openGuide(page);
    await guide.getByRole('button', { name: 'Cheeks', exact: true }).click();
    await guide.getByRole('button', { name: 'Uneven tone' }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}px`).toBeLessThanOrEqual(width);
    for (const box of await guide.getByRole('button').evaluateAll((all) => all.map((b) => b.getBoundingClientRect().toJSON()))) {
      expect(Math.min(box.width, box.height), `${width}px`).toBeGreaterThanOrEqual(43.9);
    }
  }
});

test('the hero and guide still read without JavaScript', async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(baseURL ?? '');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Book a consultation' }).first()).toBeVisible();
});

test('every area and concern ends in results or a conversation', async ({ page }) => {
  const guide = await openGuide(page);
  for (const area of ['Forehead', 'Around the eyes', 'Cheeks', 'Lips', 'Jaw and chin', 'Neck', 'All over skin']) {
    await guide.getByRole('button', { name: area, exact: true }).click();
    const questions = guide.getByRole('group', { name: 'What would you like to ask about?' }).getByRole('button');
    const count = await questions.count();
    expect(count, area).toBeGreaterThan(1);
    for (let i = 0; i < count; i++) {
      await questions.nth(i).click();
      await expect(guide.getByRole('heading', { level: 3 })).toHaveText(/Often considered for this|This one starts with a conversation/);
      await expect(guide.getByRole('link', { name: /what the consultation is for/ })).toBeVisible();
    }
  }
});

import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const UPOWAZNIENIE = '/dokumenty/upowaznienie-do-odbioru-dokumentow';
const WYPOWIEDZENIE = '/dokumenty/wypowiedzenie-umowy-o-prace-przez-pracownika';
const sheet = (page: Page) => page.locator('#document-preview');

test('strony ładują się bez błędów w konsoli', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  for (const url of ['/', '/dokumenty', '/kategorie/prawo-pracy', UPOWAZNIENIE, WYPOWIEDZENIE]) {
    await page.goto(url);
  }
  expect(errors).toEqual([]);
});

test('wyszukiwarka na stronie głównej znajduje dokument', async ({ page }) => {
  await page.goto('/');
  await page.locator('main [data-search] input').fill('upowaz');
  const result = page.locator('main [data-search-results] a').first();
  await expect(result).toContainText('Upoważnienie do odbioru dokumentów');
  await result.click();
  await expect(page).toHaveURL(new RegExp(UPOWAZNIENIE));
});

test('upoważnienie: odmiana, płeć i rodzaj dokumentu', async ({ page }) => {
  await page.goto(UPOWAZNIENIE);
  await page.locator('input[name="authorized-person"]').fill('Anna Nowak');
  await expect(sheet(page)).toContainText('panią Annę Nowak');
  await expect(sheet(page)).toContainText('legitymującą się dowodem osobistym');

  await page.locator('input[name="authorized-id-kind"][value="passport"]').check({ force: true });
  await expect(sheet(page)).toContainText('legitymującą się paszportem');
});

test('wypowiedzenie: wylicza okres i datę rozwiązania', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-02-17T10:00:00'));
  await page.goto(WYPOWIEDZENIE);
  await page.locator('input[name="contract-date"]').fill('2024-08-01');

  await expect(page.locator('[data-output="notice-summary"]')).toContainText('1 miesiąc');
  await expect(sheet(page)).toContainText('wynoszącego 1 miesiąc');
  await expect(sheet(page)).toContainText('tj. z dniem 31.03.2026 r.');
});

test('przed drukiem pyta o brakujące pola', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).printed = 0;
    window.print = () => { (window as any).printed++; };
  });
  await page.goto(UPOWAZNIENIE);

  await page.getByRole('button', { name: /Drukuj \/ Pobierz PDF/ }).click();
  await expect(page.locator('#missing-dialog')).toBeVisible();

  await page.getByRole('button', { name: 'Drukuj z pustymi miejscami' }).click();
  expect(await page.evaluate(() => (window as any).printed)).toBe(1);
});

test('wydruk pokazuje tylko kartkę', async ({ page }) => {
  await page.goto(UPOWAZNIENIE);
  await page.emulateMedia({ media: 'print' });

  await expect(page.locator('header').first()).toBeHidden(); // nawigacja
  await expect(page.locator('h1')).toBeHidden();             // tytuł strony
  await expect(page.locator('#document-form')).toBeHidden();
  await expect(sheet(page)).toBeVisible();
});

test.describe('mieści się na jednej stronie A4', () => {
  for (const url of [UPOWAZNIENIE, WYPOWIEDZENIE]) {
    test(url, async ({ page }) => {
      await page.goto(url);
      const height = await sheet(page).evaluate((el) => (el as HTMLElement).offsetHeight);
      expect(height).toBeLessThanOrEqual(1124); // 297 mm ≈ 1123 px
    });
  }
});

test('dostępność strony dokumentu (WCAG A i AA)', async ({ page }) => {
  await page.goto(UPOWAZNIENIE);
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations).toEqual([]);
});

test('@mobile podgląd wysuwa się i zamyka', async ({ page }) => {
  await page.goto(UPOWAZNIENIE);
  const pane = page.locator('#preview-pane');

  await expect(pane).toHaveAttribute('data-open', 'false');
  await page.locator('#open-preview').click();
  await expect(pane).toHaveAttribute('data-open', 'true');
  await page.locator('#close-preview').click();
  await expect(pane).toHaveAttribute('data-open', 'false');
});
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const flavorName = (page: Page) => page.locator('[data-flavor-name]');
const pickFlavor = (page: Page, name: string) =>
  page.getByRole('group', { name: 'Elegir sabor' }).getByRole('button', { name });

test('loads everything without errors and without horizontal overflow', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('requestfailed', (request) => problems.push(`Failed: ${request.url()}`));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()}: ${response.url()}`);
  });

  await page.goto('./', { waitUntil: 'networkidle' });
  await page.locator('#closing').scrollIntoViewIfNeeded();
  await expect(page.getByRole('link', { name: 'Volver a la portada' })).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
  expect(problems).toEqual([]);
});

test('changes the flavor by click and by keyboard', async ({ page }) => {
  await page.goto('./');
  await pickFlavor(page, 'Limón criollo').click();
  await expect(flavorName(page)).toHaveText('Limón criollo');
  await expect(pickFlavor(page, 'Limón criollo')).toHaveAttribute('aria-pressed', 'true');

  // The old photo leaves when the transition ends. Until then, new requests are ignored.
  await expect(page.locator('[data-disc] img')).toHaveCount(1);
  await page.keyboard.press('ArrowRight');
  await expect(flavorName(page)).toHaveText('Pitahaya');
});

test('rapid clicks settle on a single flavor', async ({ page }) => {
  await page.goto('./');
  for (const name of ['Sandía con menta', 'Limón criollo', 'Pitahaya', 'Kiwi']) {
    await pickFlavor(page, name).click();
  }

  await expect(page.locator('[data-disc] img')).toHaveCount(1);
  await expect(page.locator('#hero [data-backdrop]')).toHaveCount(1);
  const selected = page.locator('[data-flavor-option][aria-pressed="true"]');
  await expect(selected).toHaveCount(1);
  await expect(selected).toHaveAccessibleName(await flavorName(page).innerText(), {
    ignoreCase: true,
  });
});

test('a menu item takes its flavor to the cover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await page
    .getByRole('article')
    .filter({ hasText: 'Kiwi' })
    .getByRole('button', { name: 'Ver en la portada' })
    .click();
  await expect(flavorName(page)).toHaveText('Kiwi');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('the builder adds up the cup and writes the order', async ({ page }) => {
  await page.goto('./');
  const builder = page.locator('#builder');
  const total = builder.locator('[data-total]');
  await expect(total).toHaveText('RD$ 250');

  await builder.getByRole('button', { name: 'Menta' }).click();
  await builder.getByRole('button', { name: 'Grande' }).click();
  await expect(total).toHaveText('RD$ 325');

  await builder.getByRole('button', { name: 'Preparar mi pedido' }).click();
  await expect(builder.getByRole('status')).toHaveText(
    'Hola, quiero un jugo grande de naranja con sandía, con hielo, menta, rodaja en el borde. Total: RD$ 325. (Demostración: no se envió nada.)',
  );
});

test('a craving changes the fruit and the text of its section', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#cravings');
  await section.getByRole('button', { name: 'Punzante' }).click();
  await expect(section.locator('[data-craving-description]')).toContainText(
    'Punzante al principio',
  );
  await expect(section.locator('[data-plate] img')).toHaveCount(1);
  await expect(section.locator('[data-plate] img')).toHaveAttribute('src', /kiwi/);
});

test('with reduced motion nothing is pinned and all the menu can be reached', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.locator('.pin-spacer')).toHaveCount(0);
  await expect(page.locator('.is-reached')).toHaveCount(3);

  const lastItem = page.getByRole('article').last();
  await lastItem.scrollIntoViewIfNeeded();
  await expect(lastItem.getByRole('heading')).toBeInViewport();
  await page.locator('#closing').scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: 'Pídelo bien frío' })).toBeInViewport();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the products and prices can be read', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('article')).toHaveCount(5);
    const lastItem = page.getByRole('article').last();
    await lastItem.scrollIntoViewIfNeeded();
    await expect(lastItem.getByText('RD$ 220')).toBeInViewport();
  });
});

test('has no serious accessibility problems', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  const { violations } = await new AxeBuilder({ page }).analyze();
  const serious = violations.filter(({ impact }) => impact === 'serious' || impact === 'critical');
  expect(serious.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
});

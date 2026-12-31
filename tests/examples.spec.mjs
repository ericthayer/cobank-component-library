import { expect, test } from '@playwright/test';
import { examples } from '../src/public/forward-together/examples/index.mjs';

const exampleRoutes = {
  'button-draft': '/components/buttons/',
  'button-disabled': '/components/buttons/',
  'text-field': '/components/text-fields/'
};

test('every example has a page under test', () => {
  expect(Object.keys(exampleRoutes).sort()).toEqual([...examples.keys()].sort());
});

for (const [name, route] of Object.entries(exampleRoutes)) {
  test(`${name} shows the code it runs`, async ({ page }) => {
    await page.goto(route);
    const source = page.locator(`[data-example="${name}"] + details code`);
    expect(await source.textContent()).toBe(examples.get(name).markup);
  });
}

test('tabs move with the arrow, Home and End keys', async ({ page }) => {
  await page.goto('/components/buttons/');
  const tab = name => page.getByRole('tab', { name, exact: true });
  await tab('Examples').focus();
  for (const [key, name] of [['ArrowRight', 'Code'], ['End', 'Changelog'], ['ArrowRight', 'Examples'], ['ArrowLeft', 'Changelog'], ['Home', 'Examples']]) {
    await page.keyboard.press(key);
    await expect(tab(name)).toBeFocused();
    await expect(tab(name)).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel', { name, exact: true })).toBeVisible();
  }
});

test('the save example announces its result from the keyboard', async ({ page }) => {
  await page.goto('/components/buttons/');
  await page.getByRole('button', { name: 'Save draft' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Draft saved for this example.');
});

test('the text field reports an error, returns focus and recovers', async ({ page }) => {
  await page.goto('/components/text-fields/');
  const field = page.getByRole('textbox', { name: 'Workspace name' });
  const submit = page.getByRole('button', { name: 'Check name' });
  await submit.focus();
  await page.keyboard.press('Enter');
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await expect(field).toHaveAccessibleDescription(/Enter a workspace name\./);
  await field.fill('North field');
  await page.keyboard.press('Enter');
  await expect(field).toHaveAttribute('aria-invalid', 'false');
  await expect(page.getByRole('status')).toHaveText('This name is ready to use.');
});

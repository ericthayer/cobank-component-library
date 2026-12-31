import { expect, test } from '@playwright/test';
import { articles } from '../documentation/articles.mjs';
import { examples } from '../src/public/forward-together/examples/index.mjs';
import { expectAccessible } from './accessible.mjs';

const example = (page, name) => page.locator(`[data-example="${name}"]`);

// Finds each example's page from the "demo:" sections in the articles.
const exampleRoutes = Object.fromEntries(Object.entries(articles).flatMap(([route, sections]) =>
  sections.filter(([, body]) => body.startsWith('demo:')).map(([, body]) => [body.slice(5), route])));

test('every example appears on a page', () => {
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
  await example(page, 'button-draft').getByRole('button').focus();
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

test('the select reports a missing choice and clears it', async ({ page }) => {
  await page.goto('/components/select/');
  const select = page.getByLabel('Document type');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(select).toBeFocused();
  await expect(select).toHaveAccessibleDescription(/Choose the closest match.*Select a document type\./);
  await expectAccessible(page);
  await select.selectOption('Tax return');
  await expect(select).toHaveAttribute('aria-invalid', 'false');
});

test('Select all shows none, some and all', async ({ page }) => {
  await page.goto('/components/checkboxes-and-radios/');
  const all = page.getByRole('checkbox', { name: 'Select all' });
  await page.getByRole('checkbox', { name: 'Balance sheet' }).check();
  await expect(all).toBeChecked({ indeterminate: true });
  await all.click();
  for (const item of await example(page, 'checkbox-group').getByRole('checkbox').all()) await expect(item).toBeChecked();
  await all.click();
  await expect(page.getByRole('checkbox', { name: 'Balance sheet' })).not.toBeChecked();
});

test('the radio group reports a missing answer and recovers with arrow keys', async ({ page }) => {
  await page.goto('/components/checkboxes-and-radios/');
  const group = page.getByRole('radiogroup', { name: 'How should we contact you?' });
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(group).toHaveAccessibleDescription('Select how we should contact you.');
  await expect(page.getByRole('radio', { name: 'Email' })).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Phone' })).toBeChecked();
  await expect(group).toHaveAttribute('aria-invalid', 'false');
});

test('the alert example announces a failure, then a success', async ({ page }) => {
  await page.goto('/components/alerts/');
  await page.getByRole('button', { name: 'Send document' }).click();
  await expect(page.getByRole('alert')).toContainText('We couldn’t send the file');
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Send again' }).click();
  await expect(example(page, 'alert-retry').getByRole('status')).toContainText('Document received');
});

test('the dialog starts on the safe choice and returns focus', async ({ page }) => {
  await page.goto('/components/dialog/');
  const opener = example(page, 'dialog-confirm').locator('[data-open]');
  const dialog = page.getByRole('dialog', { name: 'Withdraw this request?' });
  const status = example(page, 'dialog-confirm').getByRole('status');
  await opener.click();
  await expect(dialog.getByRole('button', { name: 'Keep request' })).toBeFocused();
  await expectAccessible(page);
  await dialog.getByRole('button', { name: 'Withdraw request' }).click();
  await expect(status).toHaveText('Request withdrawn.');
  await opener.click();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(status).toHaveText('Request kept.');
});

test('a card is one link that fills the card', async ({ page }) => {
  await page.goto('/components/cards/');
  await example(page, 'card-link').locator('.card').first().click({ position: { x: 5, y: 5 } });
  await expect(page).toHaveURL('/components/alerts/');
});

test('the form keeps answers through validation and a failed send', async ({ page }) => {
  await page.goto('/components/form-with-recovery/');
  const name = page.getByLabel('Full name');
  const email = page.getByLabel('Email address');
  const submit = page.getByRole('button', { name: 'Add contact' });
  const live = example(page, 'form-recovery').locator('[data-live]');
  await submit.click();
  await expect(live).toBeFocused();
  await expect(live.getByRole('link')).toHaveCount(3);
  await expectAccessible(page);
  await live.getByRole('link', { name: 'Enter an email address.' }).click();
  await expect(email).toBeFocused();
  await name.fill('Sample Contact');
  await email.fill('sample');
  await page.getByLabel('Role').selectOption('Owner');
  await submit.click();
  await expect(live.getByRole('link')).toHaveText(['Enter an email address in the format name@example.com.']);
  await email.fill('sample@example.com');
  await submit.click();
  await expect(live).toContainText('We couldn’t add the contact');
  await expect(name).toHaveValue('Sample Contact');
  await expect(email).toHaveAttribute('aria-invalid', 'false');
  await submit.click();
  await expect(live).toContainText('Contact added');
  await expect(name).toHaveValue('');
});

test('tokens copy as a CSS variable', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/foundations/tokens/');
  await page.getByRole('button', { name: 'Copy --focus' }).click();
  await expect(page.getByRole('status')).toHaveText('--focus copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('var(--focus)');
});

test('the token page lists every token in tokens.css', async ({ page, request }) => {
  const css = await (await request.get('/forward-together/tokens.css')).text();
  await page.goto('/foundations/tokens/');
  const listed = await page.locator('[data-token]').evaluateAll(buttons => buttons.map(button => button.dataset.token));
  expect(listed).toEqual([...css.matchAll(/^\s*(--[\w-]+):/gm)].map(match => match[1]));
});

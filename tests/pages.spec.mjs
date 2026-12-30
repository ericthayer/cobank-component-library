import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { guidePages } from '../src/public/forward-together/guide-catalog.mjs';

const routes = ['/', ...guidePages.map(page => page.href)];
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const route of routes) {
  test(`${route} passes the axe WCAG 2.2 AA rules`, async ({ page }) => {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target.join(' ')) }))).toEqual([]);
  });

  test(`${route} fits a 320px viewport`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test(`${route} has working internal links`, async ({ page, request }) => {
    await page.goto(route);
    const links = await page.locator('a[href]').evaluateAll(anchors => [...new Set(
      anchors.map(anchor => anchor.href).filter(href => href.startsWith(location.origin))
    )]);
    const broken = [];
    for (const link of links) {
      const url = new URL(link);
      const response = await request.get(url.pathname);
      const html = await response.text();
      // The preview server answers unknown routes with the home page, so compare titles.
      const isHome = html.includes('<title>CoBank Design System — Forward Together</title>');
      const id = decodeURIComponent(url.hash.slice(1));
      if (!response.ok() || (isHome && url.pathname !== '/') || (id && !html.includes(`id="${id}"`))) broken.push(link);
    }
    expect(broken).toEqual([]);
  });
}

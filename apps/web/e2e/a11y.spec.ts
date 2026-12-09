import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// PLAN.md section 15: no critical accessibility blocker. Serious and critical axe findings
// against WCAG 2.1 A/AA fail the run; moderate and minor ones are left to design review.
const routes = [
  '/',
  '/games',
  '/games/snake-rush',
  '/leaderboard',
  '/community',
  '/login',
  '/register',
  '/forgot-password',
] as const;

for (const route of routes) {
  for (const width of [375, 1280] as const) {
    test(`${route} has no serious accessibility issues at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 812 : 900 });
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      // The dev server can answer with a bare document while it compiles a route.
      await expect(page.locator('html')).toHaveAttribute('lang', /.+/);
      await expect(page).toHaveTitle(/.+/);

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        // The Next.js dev overlay is not part of the product.
        .exclude('nextjs-portal')
        .analyze();
      const blocking = violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(
        blocking.map(
          (violation) => `${violation.id} (${violation.nodes.length}): ${violation.help}`,
        ),
      ).toEqual([]);
    });
  }
}

import path from 'node:path';

import { test } from '@playwright/test';

import { hideDevOverlay } from './hide-dev-overlay';

// The pictures in README.md. Run with `make readme-images`; the outputs are committed.
const outputDir = path.resolve(__dirname, '../../../docs/images');

const desktop = { width: 1440, height: 900 } as const;
const phone = { width: 375, height: 812 } as const;

test.beforeEach(async ({ page }) => {
  await hideDevOverlay(page);
});

const pages = [
  { name: 'home', path: '/', viewport: desktop },
  { name: 'games', path: '/games', viewport: desktop },
  { name: 'game-detail', path: '/games/tokmak-telasi', viewport: desktop },
  { name: 'mobile-home', path: '/', viewport: phone },
  { name: 'mobile-games', path: '/games', viewport: phone },
  { name: 'mobile-game-detail', path: '/games/snake-rush', viewport: phone },
] as const;

for (const { name, path: route, viewport } of pages) {
  test(`readme ${name}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    await page.screenshot({ path: path.join(outputDir, `${name}.png`) });
  });
}

for (const slug of ['neon-kart-racing', 'chess-arena', 'tokmak-telasi'] as const) {
  test(`readme play ${slug}`, async ({ page }) => {
    await page.setViewportSize(desktop);
    await page.goto(`/play/${slug}?state=playing`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(outputDir, `play-${slug}.png`) });
  });
}

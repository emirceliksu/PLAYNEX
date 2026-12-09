import type { Page } from '@playwright/test';

// The Next.js dev indicator sits in the corner of every capture; keep it out of the pictures.
export async function hideDevOverlay(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = 'nextjs-portal { display: none !important; }';
      document.head.append(style);
    });
  });
}

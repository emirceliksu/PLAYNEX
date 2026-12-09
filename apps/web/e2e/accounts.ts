import { type APIRequestContext, type Browser, expect, type Page } from '@playwright/test';

import { uniqueId } from './ids';
import { latestCode } from './mailpit';

// Signs a fresh player up through the register and verify screens in its own browser context.
export async function signUpPlayer(
  browser: Browser,
  request: APIRequestContext,
  tag: string,
): Promise<{ page: Page; username: string }> {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  const page = await context.newPage();
  const username = `${tag}_${uniqueId()}`.slice(0, 20);
  const email = `${username}@example.com`;
  await page.goto('/register');
  await page.getByLabel('Ad', { exact: true }).fill('Deniz');
  await page.getByLabel('Soyad').fill('Test');
  await page.getByLabel('Kullanıcı adı').fill(username);
  await page.getByLabel('E-posta').fill(email);
  await page.getByLabel('Şifre', { exact: true }).fill('uzun bir deneme cumlesi');
  await page.getByRole('button', { name: 'Kayıt ol', exact: true }).click();
  await expect(page).toHaveURL(/\/verify$/, { timeout: 30_000 });
  await page.getByLabel('Doğrulama kodu').fill(await latestCode(request, email, 'doğrulama'));
  await page.getByRole('button', { name: 'Doğrula ve başla' }).click();
  await expect(page).toHaveURL(new RegExp(`/profile/${username}`), { timeout: 30_000 });
  return { page, username };
}

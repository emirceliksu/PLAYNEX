import { expect, test } from '@playwright/test';

import { signUpPlayer } from './accounts';

test('friends see who is online, and a player can hide it', async ({ browser, request }) => {
  const first = await signUpPlayer(browser, request, 'pa');
  const second = await signUpPlayer(browser, request, 'pb');

  await first.page.goto('/friends');
  await first.page.getByLabel('Kullanıcı adı').fill(second.username);
  await first.page.getByRole('button', { name: 'İstek gönder' }).click();
  await expect(first.page.getByText('İstek gönderildi.')).toBeVisible();

  await second.page.goto('/friends');
  await second.page.getByRole('button', { name: 'Kabul et' }).click();
  await expect(second.page.getByRole('heading', { name: 'Arkadaş listesi (1)' })).toBeVisible();

  const secondRow = first.page.getByRole('listitem').filter({ hasText: second.username });
  await first.page.goto('/friends');
  await expect(secondRow.getByText('Çevrim içi')).toBeVisible();

  // The second player switches the status off; the first no longer sees anything.
  const toggle = second.page.getByLabel('Çevrim içi durumumu arkadaşlarım görsün');
  await expect(toggle).toBeChecked();
  await toggle.uncheck();
  await expect(toggle).not.toBeChecked();
  await expect(async () => {
    await first.page.goto('/friends');
    await expect(secondRow).toBeVisible();
    await expect(secondRow.getByText('Çevrim içi')).toHaveCount(0);
  }).toPass({ timeout: 15_000 });

  // The choice sticks after a reload.
  await second.page.reload();
  await expect(second.page.getByLabel('Çevrim içi durumumu arkadaşlarım görsün')).not.toBeChecked();
});

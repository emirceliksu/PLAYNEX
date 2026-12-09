import { expect, test } from '@playwright/test';

import { signUpPlayer } from './accounts';

test('a player blocks someone who asked to be a friend, then unblocks them', async ({
  browser,
  request,
}) => {
  const blocker = await signUpPlayer(browser, request, 'bl');
  const asker = await signUpPlayer(browser, request, 'as');

  async function sendRequest() {
    await asker.page.goto('/friends');
    await asker.page.getByLabel('Kullanıcı adı').fill(blocker.username);
    await asker.page.getByRole('button', { name: 'İstek gönder' }).click();
  }

  await sendRequest();
  await expect(asker.page.getByText('İstek gönderildi.')).toBeVisible();

  await blocker.page.goto('/friends');
  const request1 = blocker.page.getByRole('listitem').filter({ hasText: asker.username });
  await expect(blocker.page.getByRole('heading', { name: 'Gelen istekler (1)' })).toBeVisible();
  await request1.getByRole('button', { name: 'Engelle' }).click();

  // The request is gone and the player is listed as blocked.
  await expect(blocker.page.getByRole('heading', { name: 'Engellediklerin (1)' })).toBeVisible();
  await expect(blocker.page.getByRole('heading', { name: /Gelen istekler/ })).toHaveCount(0);

  // The blocked player cannot tell they were blocked: the account just looks missing.
  await sendRequest();
  await expect(asker.page.getByText('Bu kullanıcı adıyla bir oyuncu yok.')).toBeVisible();

  await blocker.page.goto('/friends');
  await blocker.page
    .getByRole('listitem')
    .filter({ hasText: asker.username })
    .getByRole('button', { name: 'Engeli kaldır' })
    .click();
  await expect(blocker.page.getByRole('heading', { name: /Engellediklerin/ })).toHaveCount(0);

  await sendRequest();
  await expect(asker.page.getByText('İstek gönderildi.')).toBeVisible();
});

test('blocking a friend ends the friendship', async ({ browser, request }) => {
  const first = await signUpPlayer(browser, request, 'fa');
  const second = await signUpPlayer(browser, request, 'fb');

  await first.page.goto('/friends');
  await first.page.getByLabel('Kullanıcı adı').fill(second.username);
  await first.page.getByRole('button', { name: 'İstek gönder' }).click();
  await expect(first.page.getByText('İstek gönderildi.')).toBeVisible();

  await second.page.goto('/friends');
  await second.page.getByRole('button', { name: 'Kabul et' }).click();
  await expect(second.page.getByRole('heading', { name: 'Arkadaş listesi (1)' })).toBeVisible();

  await second.page
    .getByRole('listitem')
    .filter({ hasText: first.username })
    .getByRole('button', { name: 'Engelle' })
    .click();
  await expect(second.page.getByRole('heading', { name: 'Arkadaş listesi (0)' })).toBeVisible();

  await first.page.goto('/friends');
  await expect(first.page.getByRole('heading', { name: 'Arkadaş listesi (0)' })).toBeVisible();
});

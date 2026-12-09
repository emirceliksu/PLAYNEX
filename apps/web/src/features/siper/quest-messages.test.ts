import { describe, expect, it } from 'vitest';

import en from '../../../messages/en.json';
import tr from '../../../messages/tr.json';

// Quest keys live in apps/api/src/progression.rs; a quest without a name shows a raw key.
const questKeys = [
  'play3',
  'win2',
  'kills15',
  'headshots5',
  'knife1',
  'plant2',
  'multi1',
  'damage1500',
  'week_play15',
  'week_win8',
  'week_kills100',
  'week_headshots30',
  'week_plant10',
  'week_damage10000',
];

describe.each([
  ['tr', tr],
  ['en', en],
])('Siper quest names (%s)', (_, messages) => {
  it('names every quest', () => {
    for (const key of questKeys) {
      expect(messages.siper.profile.quest, key).toHaveProperty(key);
    }
  });
});

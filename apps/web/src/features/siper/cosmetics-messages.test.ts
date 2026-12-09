import { describe, expect, it } from 'vitest';

import cosmetics from '../../../../../games/3d/siper/data/cosmetics.json';
import en from '../../../messages/en.json';
import tr from '../../../messages/tr.json';

// A cosmetic the API can hand out without a name in the messages breaks the profile page.
describe.each([
  ['tr', tr],
  ['en', en],
])('Siper cosmetic names (%s)', (_, messages) => {
  it('names every skin', () => {
    for (const { id } of cosmetics.skins) {
      expect(messages.siper.profile.skin, id).toHaveProperty(id);
    }
  });

  it('names every outfit', () => {
    for (const { id } of cosmetics.outfits) {
      expect(messages.siper.profile.outfit, id).toHaveProperty(id);
    }
  });
});

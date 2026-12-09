'use client';

import { Button } from '@playnex/ui';
import { useTranslations } from 'next-intl';
import { useActionState } from 'react';

import { moderateRelease } from './actions';

interface ReleaseModerationProps {
  id: string;
  hidden: boolean;
}

export function ReleaseModeration({ id, hidden }: ReleaseModerationProps) {
  const t = useTranslations('admin.reports');
  const [state, action, pending] = useActionState(moderateRelease, {});
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="mode" value={hidden ? 'restore' : 'hide'} />
      <Button type="submit" size="sm" variant="secondary" disabled={pending}>
        {hidden ? t('game.restore') : t('game.hide')}
      </Button>
      {state.error ? (
        <span role="alert" className="text-label-sm text-coral-text">
          {t('failed')}
        </span>
      ) : null}
    </form>
  );
}

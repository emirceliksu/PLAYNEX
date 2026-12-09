'use client';

import { useTranslations } from 'next-intl';
import { useActionState, useRef } from 'react';

import { type ActionState, setPresence } from './actions';

export function PresenceToggle({ visible }: { visible: boolean }) {
  const t = useTranslations('siper.friends');
  const form = useRef<HTMLFormElement>(null);
  const [state, action] = useActionState(setPresence, {} satisfies ActionState);
  return (
    <form ref={form} action={action} className="flex flex-wrap items-center gap-3">
      <label className="flex cursor-pointer items-center gap-2.5 text-body-sm text-fg-secondary">
        <input
          type="checkbox"
          name="visible"
          defaultChecked={visible}
          onChange={() => form.current?.requestSubmit()}
          className="size-4 accent-[var(--pn-brand-solid)]"
        />
        {t('showOnline')}
      </label>
      {state.error ? (
        <span role="alert" className="text-label-sm text-coral-text">
          {t('errors.generic')}
        </span>
      ) : null}
    </form>
  );
}

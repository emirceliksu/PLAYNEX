'use client';

import type { PlayMode } from '@playnex/shared-types';
import { ChevronRight, Globe, User, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';

const icons = { solo: User, local: Users, online: Globe } as const;

export function ModePicker({
  modes,
  onPick,
}: {
  modes: PlayMode[];
  onPick: (mode: PlayMode) => void;
}) {
  const t = useTranslations('lobby');

  return (
    <div className="flex w-full flex-col gap-4">
      <p className="font-display text-title-lg">{t('title')}</p>
      <ul className="flex flex-col gap-2.5">
        {modes.map((mode, index) => {
          const Icon = icons[mode];
          return (
            <li key={mode}>
              <motion.button
                type="button"
                onClick={() => onPick(mode)}
                autoFocus={index === 0}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                className="group flex w-full cursor-pointer items-center gap-3.5 rounded-xl border border-border-subtle bg-surface-raised p-3.5 text-left shadow-raised transition-colors duration-(--pn-duration-fast) ease-out hover:border-brand-solid/45 hover:bg-surface-overlay focus-visible:outline-2 focus-visible:outline-border-focus"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-soft-text transition-colors group-hover:bg-brand-solid group-hover:text-fg-on-brand">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-display text-title-sm text-fg-primary">
                    {t(`modes.${mode}.title`)}
                  </span>
                  <span className="text-body-sm text-fg-secondary">{t(`modes.${mode}.hint`)}</span>
                </span>
                <ChevronRight
                  aria-hidden
                  className="size-4 shrink-0 text-fg-muted transition-transform duration-(--pn-duration-fast) group-hover:translate-x-0.5 group-hover:text-fg-primary"
                />
              </motion.button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

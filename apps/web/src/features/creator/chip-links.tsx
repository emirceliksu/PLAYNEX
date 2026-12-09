'use client';

import { cn } from '@playnex/ui';
import { motion } from 'motion/react';

import { Link } from '@/i18n/navigation';

// Filters as plain links: the community page is server rendered and every
// filter state has its own shareable URL.
export function ChipLinks({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string; active: boolean }[];
}) {
  return (
    <nav
      aria-label={label}
      className="inline-flex h-10 flex-wrap items-center gap-1 rounded-xl border border-border-subtle bg-surface-sunken p-1"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? 'page' : undefined}
          className={cn(
            'relative inline-flex h-full items-center rounded-lg px-3.5 font-display text-label-md whitespace-nowrap',
            'transition-colors duration-(--pn-duration-fast) ease-out',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
            item.active ? 'text-fg-primary' : 'text-fg-secondary hover:text-fg-primary',
          )}
        >
          {item.active ? (
            <motion.span
              layoutId={`pn-chip-${label}`}
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              aria-hidden
              className="absolute inset-0 rounded-lg bg-surface-raised shadow-[inset_0_1px_0_0_oklch(1_0_0/6%),0_1px_2px_0_oklch(0_0_0/30%)]"
            />
          ) : null}
          <span className="relative z-10">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

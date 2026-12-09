'use client';

import { cn } from '@playnex/ui';
import { Flag, LayoutDashboard, Users } from 'lucide-react';
import { motion } from 'motion/react';

import { Link } from '@/i18n/navigation';

const icons = {
  overview: LayoutDashboard,
  users: Users,
  reports: Flag,
} as const;

export interface AdminTabItem {
  key: 'overview' | 'users' | 'reports';
  href: string;
  label: string;
  current: boolean;
}

export function AdminTabs({ label, items }: { label: string; items: AdminTabItem[] }) {
  return (
    <nav
      aria-label={label}
      className="inline-flex h-11 w-fit flex-wrap items-center gap-1 rounded-xl border border-border-subtle bg-surface-sunken p-1"
    >
      {items.map((item) => {
        const Icon = icons[item.key];
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={item.current ? 'page' : undefined}
            className={cn(
              'relative inline-flex h-full items-center gap-2 rounded-lg px-3.5 font-display text-label-md whitespace-nowrap',
              'transition-colors duration-(--pn-duration-fast) ease-out',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
              item.current ? 'text-fg-primary' : 'text-fg-secondary hover:text-fg-primary',
            )}
          >
            {item.current ? (
              <motion.span
                layoutId="pn-admin-tabs"
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                aria-hidden
                className="absolute inset-0 rounded-lg bg-surface-raised shadow-[inset_0_1px_0_0_oklch(1_0_0/6%),0_1px_2px_0_oklch(0_0_0/30%)]"
              />
            ) : null}
            <Icon aria-hidden className="relative z-10 size-4" />
            <span className="relative z-10">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

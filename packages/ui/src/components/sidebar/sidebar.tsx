'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cn } from '../../lib/cn';
import { DefaultLink } from '../../lib/default-link';
import type { LinkComponent } from '../../lib/link';

export interface NavItem {
  href: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
}

export interface SidebarProps {
  // Accessible name for the navigation landmark.
  label: string;
  items: NavItem[];
  brand: ReactNode;
  footer?: ReactNode;
  linkComponent?: LinkComponent;
  className?: string;
}

// Collapses to icons below the lg breakpoint purely with CSS, so there is no layout flash.
export function Sidebar({ label, items, brand, footer, linkComponent, className }: SidebarProps) {
  const Link = linkComponent ?? DefaultLink;

  return (
    <aside
      className={cn(
        'flex h-full w-sidebar-compact flex-col border-r border-border-subtle/80 bg-surface-sunken/70 lg:w-sidebar',
        className,
      )}
    >
      <div className="flex h-topbar shrink-0 items-center px-4 lg:px-5">{brand}</div>
      <nav aria-label={label} className="flex-1 overflow-y-auto px-2.5 py-2 lg:px-3">
        <ul className="flex flex-col gap-1.5">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                title={item.label}
                aria-current={item.active ? 'page' : undefined}
                className={cn(
                  'group relative flex h-11 items-center justify-center gap-3 rounded-xl px-2 font-display text-label-md max-lg:mx-auto max-lg:size-11 max-lg:px-0 lg:justify-start',
                  'transition-colors duration-(--pn-duration-fast) ease-out',
                  item.active ? 'text-fg-primary' : 'text-fg-secondary hover:text-fg-primary',
                )}
              >
                {item.active ? (
                  <motion.span
                    layoutId="pn-sidebar-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    aria-hidden
                    className="absolute inset-0 rounded-xl bg-surface-raised shadow-[inset_0_1px_0_0_oklch(1_0_0/7%)] ring-1 ring-border-strong/60"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-xl bg-surface-raised/0 transition-colors duration-(--pn-duration-fast) group-hover:bg-surface-raised/60"
                  />
                )}
                <span
                  aria-hidden
                  className={cn(
                    'relative z-10 flex size-7 shrink-0 items-center justify-center rounded-lg transition-all duration-(--pn-duration-fast)',
                    '[&>svg]:size-4 [&>svg]:stroke-[2.2] [&>svg]:transition-transform [&>svg]:duration-(--pn-duration-fast)',
                    'group-hover:[&>svg]:scale-110',
                    item.active
                      ? 'bg-brand-solid text-fg-on-brand shadow-[0_2px_10px_-2px_var(--color-brand-solid)]'
                      : 'bg-surface-overlay/70 text-fg-muted group-hover:bg-surface-overlay group-hover:text-fg-primary',
                  )}
                >
                  {item.icon}
                </span>
                <span className="relative z-10 truncate max-lg:sr-only">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {footer ? (
        <div className="shrink-0 border-t border-border-subtle/70 p-2.5 lg:p-3">{footer}</div>
      ) : null}
    </aside>
  );
}

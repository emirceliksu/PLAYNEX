import type { ReactNode } from 'react';

import { cn } from '../../lib/cn';

export interface TopbarProps {
  // Shown on viewports without the sidebar; the sidebar carries the brand otherwise.
  brand?: ReactNode;
  search?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function Topbar({ brand, search, actions, className }: TopbarProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-40 flex h-topbar items-center gap-3 border-b border-border-subtle bg-surface-canvas/85 px-4 backdrop-blur-md md:gap-6 md:px-6',
        className,
      )}
    >
      {brand ? <div className="shrink-0 md:hidden">{brand}</div> : null}
      <div className="hidden flex-1 md:block" aria-hidden />
      <div className="min-w-0 flex-1 md:w-full md:max-w-md md:flex-none lg:max-w-lg">{search}</div>
      <div className="flex shrink-0 items-center justify-end gap-2 md:flex-1 md:gap-2.5">
        {actions}
      </div>
    </header>
  );
}

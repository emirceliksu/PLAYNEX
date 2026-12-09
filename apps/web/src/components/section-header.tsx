import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { Link } from '@/i18n/navigation';

interface SectionHeaderProps {
  title: string;
  hint?: string;
  href?: string;
  linkLabel?: string;
  actions?: ReactNode;
  // Visual scale varies per section so the page keeps a rhythm instead of a template grid.
  size?: 'md' | 'lg';
}

export function SectionHeader({
  title,
  hint,
  href,
  linkLabel,
  actions,
  size = 'md',
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h2
          className={size === 'lg' ? 'font-display text-display-sm' : 'font-display text-title-lg'}
        >
          {title}
        </h2>
        {hint ? <p className="mt-1 text-body-sm text-fg-muted">{hint}</p> : null}
      </div>
      {actions}
      {href && linkLabel ? (
        <Link
          href={href}
          className="group inline-flex h-8 items-center gap-1.5 rounded-md px-2 font-display text-label-md text-fg-muted transition-colors duration-(--pn-duration-fast) hover:bg-surface-raised/70 hover:text-fg-primary"
        >
          {linkLabel}
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-(--pn-duration-fast) group-hover:translate-x-0.5"
          />
        </Link>
      ) : null}
    </div>
  );
}

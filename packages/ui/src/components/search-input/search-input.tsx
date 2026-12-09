import { Search } from 'lucide-react';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export interface SearchInputProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label: string;
  shortcutHint?: string;
}

export function SearchInput({ label, shortcutHint, className, ...props }: SearchInputProps) {
  return (
    <label className={cn('relative block', className)}>
      <span className="sr-only">{label}</span>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-muted"
      />
      <input
        type="search"
        className={cn(
          'h-10 w-full appearance-none rounded-[10px] border border-border-subtle bg-surface-sunken/80 pr-4 pl-10 text-body-sm text-fg-primary',
          'placeholder:text-fg-muted',
          'transition-[border-color,background-color,box-shadow] duration-(--pn-duration-fast) ease-out',
          'hover:border-border-strong hover:bg-surface-sunken',
          'focus-visible:border-border-focus/80 focus-visible:bg-surface-sunken focus-visible:ring-2 focus-visible:ring-border-focus/25 focus-visible:outline-none',
          shortcutHint && 'pr-12',
        )}
        {...props}
      />
      {shortcutHint ? (
        <kbd
          aria-hidden
          className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm border border-border-subtle bg-surface-raised px-1.5 py-0.5 font-display text-[0.6875rem] leading-none text-fg-muted"
        >
          {shortcutHint}
        </kbd>
      ) : null}
    </label>
  );
}

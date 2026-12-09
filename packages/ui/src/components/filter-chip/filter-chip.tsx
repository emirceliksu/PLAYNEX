'use client';

import { ToggleGroup } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export function FilterGroup({
  className,
  ...props
}: ComponentPropsWithRef<typeof ToggleGroup.Root>) {
  return <ToggleGroup.Root className={cn('flex flex-wrap gap-2', className)} {...props} />;
}

export function FilterChip({
  className,
  ...props
}: ComponentPropsWithRef<typeof ToggleGroup.Item>) {
  return (
    <ToggleGroup.Item
      className={cn(
        'inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-surface-raised px-3.5',
        'font-display text-label-md whitespace-nowrap text-fg-secondary select-none',
        'transition-[background-color,border-color,color,transform] duration-(--pn-duration-fast) ease-out',
        'hover:border-border-strong hover:bg-surface-overlay hover:text-fg-primary',
        'data-[state=on]:border-brand-solid/60 data-[state=on]:bg-brand-soft data-[state=on]:text-brand-soft-text data-[state=on]:shadow-[inset_0_1px_0_0_oklch(1_0_0/8%)]',
        'disabled:pointer-events-none disabled:opacity-50',
        '[&>svg]:size-4',
        className,
      )}
      {...props}
    />
  );
}

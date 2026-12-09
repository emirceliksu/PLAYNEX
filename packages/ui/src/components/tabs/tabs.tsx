'use client';

import { Tabs as RadixTabs } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export const Tabs = RadixTabs.Root;

export function TabsList({ className, ...props }: ComponentPropsWithRef<typeof RadixTabs.List>) {
  return (
    <RadixTabs.List
      className={cn(
        'inline-flex h-10 items-center gap-1 rounded-lg border border-border-subtle bg-surface-sunken p-1',
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: ComponentPropsWithRef<typeof RadixTabs.Trigger>) {
  return (
    <RadixTabs.Trigger
      className={cn(
        'inline-flex h-full cursor-pointer items-center gap-2 rounded-md px-3.5 font-display text-label-md whitespace-nowrap text-fg-secondary',
        'transition-[background-color,color,box-shadow,transform] duration-(--pn-duration-fast) ease-out',
        'hover:text-fg-primary active:scale-[0.98]',
        'data-[state=active]:bg-surface-raised data-[state=active]:text-fg-primary data-[state=active]:shadow-[inset_0_1px_0_0_oklch(1_0_0/6%),0_1px_2px_0_oklch(0_0_0/30%)]',
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: ComponentPropsWithRef<typeof RadixTabs.Content>) {
  return (
    <RadixTabs.Content
      className={cn('mt-4 outline-none data-[state=active]:animate-fade-in', className)}
      {...props}
    />
  );
}

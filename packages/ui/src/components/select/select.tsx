'use client';

import { Check, ChevronDown } from 'lucide-react';
import { Select as RadixSelect } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export const Select = RadixSelect.Root;
export const SelectValue = RadixSelect.Value;
export const SelectGroup = RadixSelect.Group;

export function SelectTrigger({
  className,
  children,
  ...props
}: ComponentPropsWithRef<typeof RadixSelect.Trigger>) {
  return (
    <RadixSelect.Trigger
      className={cn(
        'group inline-flex h-10 min-w-52 cursor-pointer items-center justify-between gap-2.5 rounded-[10px] border border-border-subtle bg-surface-raised px-3.5',
        'font-display text-label-md text-fg-primary shadow-[inset_0_1px_0_0_oklch(1_0_0/6%)]',
        'transition-[border-color,background-color,box-shadow] duration-(--pn-duration-fast) ease-out',
        'hover:border-border-strong hover:bg-surface-overlay',
        'focus-visible:border-border-focus/80 focus-visible:ring-2 focus-visible:ring-border-focus/25 focus-visible:outline-none',
        'data-[state=open]:border-border-strong data-[state=open]:bg-surface-overlay',
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2.5 truncate">{children}</span>
      <RadixSelect.Icon asChild>
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-fg-muted transition-transform duration-(--pn-duration-fast) group-data-[state=open]:rotate-180"
        />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
}

export function SelectContent({
  className,
  children,
  position = 'popper',
  ...props
}: ComponentPropsWithRef<typeof RadixSelect.Content>) {
  return (
    <RadixSelect.Portal>
      <RadixSelect.Content
        position={position}
        sideOffset={6}
        className={cn(
          'z-50 max-h-80 min-w-(--radix-select-trigger-width) overflow-hidden rounded-xl border border-border-strong bg-surface-overlay p-1.5 shadow-overlay',
          'data-[state=open]:animate-pop-in',
          className,
        )}
        {...props}
      >
        <RadixSelect.Viewport className="flex flex-col gap-0.5">{children}</RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: ComponentPropsWithRef<typeof RadixSelect.Item>) {
  return (
    <RadixSelect.Item
      className={cn(
        'relative flex cursor-pointer items-center gap-2.5 rounded-lg py-2 pr-8 pl-2.5 font-display text-label-md text-fg-secondary outline-none select-none',
        'transition-colors duration-(--pn-duration-fast)',
        'data-[highlighted]:bg-surface-raised data-[highlighted]:text-fg-primary',
        'data-[state=checked]:bg-brand-soft/80 data-[state=checked]:text-brand-soft-text',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <RadixSelect.ItemText asChild>
        <span className="flex min-w-0 items-center gap-2.5">{children}</span>
      </RadixSelect.ItemText>
      <RadixSelect.ItemIndicator className="absolute right-2.5 flex items-center text-brand-soft-text">
        <Check aria-hidden className="size-4" />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
}

import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export const iconButtonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent cursor-pointer',
    'transition-[transform,background-color,border-color,box-shadow,color] duration-(--pn-duration-fast) ease-out',
    'disabled:pointer-events-none disabled:opacity-50',
    '[&>svg]:size-[1.2em]',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-brand-solid text-fg-on-brand shadow-[inset_0_1px_0_0_oklch(1_0_0/18%),0_2px_0_0_var(--pn-shadow-ink)]',
          'hover:-translate-y-px hover:bg-brand-solid-hover',
          'active:translate-y-[1px] active:shadow-none',
        ],
        secondary: [
          'border-border-strong bg-surface-raised text-fg-primary',
          'hover:border-fg-muted hover:bg-surface-overlay',
        ],
        ghost: 'bg-transparent text-fg-secondary hover:bg-surface-raised hover:text-fg-primary',
      },
      size: {
        sm: 'size-9 text-body-sm',
        md: 'size-10 text-body-md',
        lg: 'size-12 text-body-lg',
      },
    },
    defaultVariants: {
      variant: 'ghost',
      size: 'md',
    },
  },
);

export interface IconButtonProps
  extends ComponentPropsWithRef<'button'>, VariantProps<typeof iconButtonVariants> {
  // Accessible name; the icon itself is decorative.
  label: string;
  asChild?: boolean;
}

export function IconButton({
  className,
  variant,
  size,
  label,
  asChild = false,
  children,
  ...props
}: IconButtonProps) {
  const Component = asChild ? Slot.Root : 'button';

  return (
    <Component
      className={cn(iconButtonVariants({ variant, size }), className)}
      aria-label={label}
      title={label}
      {...props}
    >
      {children}
    </Component>
  );
}

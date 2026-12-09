import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { Slot } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

import { cn } from '../../lib/cn';

export const buttonVariants = cva(
  [
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap select-none',
    'font-display font-semibold tracking-tight',
    'rounded-lg border border-transparent',
    'transition-[transform,background-color,border-color,box-shadow,color] duration-(--pn-duration-fast) ease-out',
    'disabled:pointer-events-none disabled:opacity-50',
    'aria-busy:cursor-progress',
  ],
  {
    variants: {
      variant: {
        // Tactile game button: crisp top highlight + solid bottom press lip.
        primary: [
          'border-brand-solid-active/60 bg-brand-solid text-fg-on-brand',
          'shadow-[inset_0_1px_0_0_oklch(1_0_0/18%),0_3px_0_0_var(--pn-shadow-ink)]',
          'hover:-translate-y-px hover:bg-brand-solid-hover hover:shadow-[inset_0_1px_0_0_oklch(1_0_0/22%),0_4px_0_0_var(--pn-shadow-ink)]',
          'active:translate-y-[2px] active:bg-brand-solid-active active:shadow-none',
        ],
        secondary: [
          'border-border-strong bg-surface-raised text-fg-primary',
          'shadow-[inset_0_1px_0_0_oklch(1_0_0/6%),0_2px_0_0_var(--pn-shadow-ink)]',
          'hover:-translate-y-px hover:border-fg-muted hover:bg-surface-overlay',
          'active:translate-y-[1px] active:bg-surface-sunken active:shadow-none',
        ],
        ghost: [
          'bg-transparent text-fg-secondary',
          'hover:bg-surface-raised hover:text-fg-primary',
          'active:bg-surface-sunken',
        ],
        danger: [
          'border-coral-solid/80 bg-coral-solid text-fg-inverse',
          'shadow-[inset_0_1px_0_0_oklch(1_0_0/18%),0_3px_0_0_var(--pn-shadow-ink)]',
          'hover:-translate-y-px hover:shadow-[inset_0_1px_0_0_oklch(1_0_0/22%),0_4px_0_0_var(--pn-shadow-ink)] hover:brightness-105',
          'active:translate-y-[2px] active:shadow-none',
        ],
      },
      size: {
        sm: 'h-9 px-3.5 text-label-md',
        md: 'h-10 px-4.5 text-body-sm font-semibold',
        lg: 'h-12 px-6 text-title-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends ComponentPropsWithRef<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  // Screen-reader announcement while loading; comes from the app's i18n layer.
  loadingLabel?: string;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  loadingLabel,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button';

  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled === true || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 aria-hidden className="size-[1.15em] animate-spin" />
          {loadingLabel ? <span className="sr-only">{loadingLabel}</span> : null}
        </>
      ) : null}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Component>
  );
}

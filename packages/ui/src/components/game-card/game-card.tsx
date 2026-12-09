'use client';

import type { AccentName, GameStatus } from '@playnex/shared-types';
import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

import { cn } from '../../lib/cn';
import { DefaultLink } from '../../lib/default-link';
import type { LinkComponent } from '../../lib/link';
import { Badge } from '../badge/badge';
import { Button } from '../button/button';

const accentSurfaces: Record<AccentName, string> = {
  brand: 'bg-brand-soft',
  cyan: 'bg-cyan-soft',
  yellow: 'bg-yellow-soft',
  pink: 'bg-pink-soft',
  mint: 'bg-mint-soft',
  coral: 'bg-coral-soft',
};

const accentHoverBorders: Record<AccentName, string> = {
  brand: 'group-hover:border-brand-solid/45',
  cyan: 'group-hover:border-cyan-solid/45',
  yellow: 'group-hover:border-yellow-solid/45',
  pink: 'group-hover:border-pink-solid/45',
  mint: 'group-hover:border-mint-solid/45',
  coral: 'group-hover:border-coral-solid/45',
};

const accentDots: Record<AccentName, string> = {
  brand: 'bg-brand-solid',
  cyan: 'bg-cyan-solid',
  yellow: 'bg-yellow-solid',
  pink: 'bg-pink-solid',
  mint: 'bg-mint-solid',
  coral: 'bg-coral-solid',
};

export interface GameCardProps {
  variant?: 'featured' | 'standard' | 'compact';
  title: string;
  tagline?: string;
  description?: string;
  accent: AccentName;
  status: GameStatus;
  cover: ReactNode;
  // Detail page; the whole card is this link.
  href: string;
  // Direct play target; omitted for games that cannot be played yet.
  playHref?: string;
  playLabel: string;
  statusLabel?: string;
  eyebrow?: string;
  badges?: ReactNode;
  meta?: ReactNode;
  linkComponent?: LinkComponent;
  className?: string;
}

export function GameCard({
  variant = 'standard',
  title,
  tagline,
  description,
  accent,
  status,
  cover,
  href,
  playHref,
  playLabel,
  statusLabel,
  eyebrow,
  badges,
  meta,
  linkComponent,
  className,
}: GameCardProps) {
  const Link = linkComponent ?? DefaultLink;
  const playable = status === 'live' && Boolean(playHref);
  const muted = status === 'coming-soon';

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const spotlight = (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background:
          'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), oklch(1 0 0 / 5%), transparent 70%)',
      }}
    />
  );

  const spring = { type: 'spring', stiffness: 420, damping: 30 } as const;

  const coverFrame = (
    <div
      className={cn(
        'relative overflow-hidden rounded-lg border border-border-subtle',
        'after:ring-white/8 after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-inset',
        'transition-[border-color,transform] duration-(--pn-duration-base) ease-out',
        accentHoverBorders[accent],
        accentSurfaces[accent],
      )}
    >
      <div className="transition-transform duration-(--pn-duration-base) ease-out motion-safe:group-hover:scale-[1.03]">
        {cover}
      </div>
      {statusLabel && status !== 'live' ? (
        <Badge
          sticker
          tone={status === 'beta' ? 'cyan' : 'yellow'}
          className="absolute top-2.5 left-2.5"
        >
          {statusLabel}
        </Badge>
      ) : null}
    </div>
  );

  // The title link is stretched over the card; the play button sits above it in the stacking order.
  const titleLink = (
    <Link
      href={href}
      className="font-display text-fg-primary after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-border-focus"
    >
      {title}
    </Link>
  );

  const playButton = playable ? (
    <Button asChild size={variant === 'featured' ? 'lg' : 'sm'} className="relative z-10">
      <Link href={playHref ?? href}>
        <Play aria-hidden className="size-[1.05em] fill-current" />
        {playLabel}
      </Link>
    </Button>
  ) : null;

  if (variant === 'compact') {
    return (
      <motion.article
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.985 }}
        transition={spring}
        className={cn(
          'group relative flex w-40 flex-col gap-2.5 rounded-xl border border-border-subtle bg-surface-raised/80 p-2',
          'transition-[border-color,background-color,box-shadow] duration-(--pn-duration-fast) ease-out',
          'hover:border-border-strong hover:bg-surface-raised hover:shadow-raised',
          muted && 'opacity-75',
          className,
        )}
      >
        {coverFrame}
        <div className="flex flex-col gap-0.5 px-1 pb-0.5">
          <h3 className="truncate text-label-md">{titleLink}</h3>
          {meta ? <div className="text-label-sm text-fg-muted">{meta}</div> : null}
        </div>
      </motion.article>
    );
  }

  if (variant === 'featured') {
    return (
      <motion.article
        onPointerMove={onPointerMove}
        whileHover={{ y: -2 }}
        transition={spring}
        className={cn(
          'group relative grid gap-6 overflow-hidden rounded-2xl border border-border-subtle bg-surface-raised p-4 shadow-raised md:grid-cols-[3fr_2fr] md:p-6',
          'transition-[border-color] duration-(--pn-duration-base) ease-out',
          accentHoverBorders[accent],
          className,
        )}
      >
        {spotlight}
        {coverFrame}
        <div className="relative flex flex-col justify-center gap-4">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-border-subtle bg-surface-sunken px-3 py-1 font-display text-label-sm font-semibold tracking-wider text-fg-secondary uppercase">
              <span aria-hidden className={cn('size-2 rounded-full', accentDots[accent])} />
              {eyebrow}
            </p>
          ) : null}
          <div className="flex flex-col gap-2">
            <h2 className="text-display-md">{titleLink}</h2>
            {tagline ? <p className="text-title-sm text-fg-secondary">{tagline}</p> : null}
            {description ? (
              <p className="max-w-[48ch] text-body-sm text-fg-secondary">{description}</p>
            ) : null}
          </div>
          {badges ? <div className="flex flex-wrap gap-1.5">{badges}</div> : null}
          <div className="mt-2 flex flex-wrap items-center gap-4">
            {playButton}
            {meta ? <div className="text-label-md text-fg-muted">{meta}</div> : null}
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      onPointerMove={onPointerMove}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={spring}
      className={cn(
        'group relative flex flex-col gap-3 overflow-hidden rounded-xl border border-border-subtle bg-surface-raised p-2.5',
        'transition-[border-color,box-shadow] duration-(--pn-duration-fast) ease-out',
        'hover:shadow-raised',
        accentHoverBorders[accent],
        muted && 'opacity-75',
        className,
      )}
    >
      {spotlight}
      {coverFrame}
      <div className="relative flex flex-1 flex-col justify-between gap-3 px-1 pb-1">
        <div className="min-w-0">
          <h3 className="truncate text-title-sm">{titleLink}</h3>
          {tagline ? (
            <p className="mt-0.5 truncate text-body-sm text-fg-secondary">{tagline}</p>
          ) : null}
        </div>
        {badges || meta || playButton ? (
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-label-sm text-fg-muted">
              {badges}
              {meta ? <span className="truncate">{meta}</span> : null}
            </div>
            {playButton}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

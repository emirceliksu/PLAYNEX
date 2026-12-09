import type { LeaderboardEntry } from '@playnex/shared-types';
import { Avatar, Badge, EmptyState, ScoreValue } from '@playnex/ui';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { SectionHeader } from '@/components/section-header';
import { Link } from '@/i18n/navigation';
import { findGame } from '@/lib/catalog/games';
import { localeTag } from '@/lib/format';

const trendIcons = {
  up: <TrendingUp aria-hidden className="size-4 text-mint-text" />,
  down: <TrendingDown aria-hidden className="size-4 text-coral-text" />,
  same: <Minus aria-hidden className="size-4 text-fg-muted" />,
} as const;

interface RankingListProps {
  entries: LeaderboardEntry[];
  currentUsername?: string;
}

export async function RankingList({ entries, currentUsername }: RankingListProps) {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  return (
    <section className="flex flex-col gap-5">
      <SectionHeader
        title={t('home.ranking')}
        hint={t('home.rankingHint')}
        href="/leaderboard"
        linkLabel={t('common.viewAll')}
      />
      {entries.length === 0 ? (
        <EmptyState
          scene="podium"
          title={t('home.rankingEmpty.title')}
          description={t('home.rankingEmpty.description')}
        />
      ) : (
        <ol className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface-raised shadow-raised">
          {entries.map((entry) => {
            const game = findGame(entry.gameSlug);
            const isYou = entry.player.username === currentUsername;
            const rankBadge =
              entry.rank === 1
                ? 'bg-yellow-solid text-ink-950'
                : entry.rank === 2
                  ? 'bg-ink-300 text-ink-950'
                  : entry.rank === 3
                    ? 'bg-coral-solid text-ink-950'
                    : 'text-fg-muted';
            return (
              <li
                key={`${entry.player.username}-${entry.gameSlug}`}
                className={`flex items-center gap-3 px-3.5 py-3 md:gap-4 md:px-4 ${isYou ? 'bg-brand-soft/45' : 'hover:bg-surface-overlay/50'}`}
              >
                <span
                  className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md font-display text-label-md tabular-nums ${rankBadge}`}
                >
                  {entry.rank}
                </span>
                <Avatar name={entry.player.displayName} seed={entry.player.avatarSeed} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/profile/${entry.player.username}`}
                      className="truncate font-display text-label-md text-fg-primary hover:underline"
                    >
                      {entry.player.displayName}
                    </Link>
                    {isYou ? (
                      <Badge tone="brand" size="sm">
                        {t('common.you')}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="truncate text-label-sm text-fg-muted">{game?.title}</p>
                </div>
                <span title={t(`leaderboard.trend.${entry.trend}`)}>{trendIcons[entry.trend]}</span>
                <ScoreValue
                  value={entry.score}
                  locale={localeTag(locale)}
                  animate={false}
                  className="w-20 text-right text-title-sm text-fg-primary"
                />
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

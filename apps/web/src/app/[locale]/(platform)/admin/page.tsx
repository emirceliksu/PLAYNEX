import type { AdminOverview } from '@playnex/shared-types';
import { Avatar, EmptyState } from '@playnex/ui';
import {
  Activity,
  ArrowUpRight,
  Ban,
  Clock,
  Flag,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { SectionHeader } from '@/components/section-header';
import { AdminHeader } from '@/features/admin/admin-header';
import { adminMetadata, requireAdmin } from '@/features/admin/admin-session';
import { UserStatus } from '@/features/admin/user-status';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { callApi } from '@/lib/auth/api';
import { formatNumber, formatRelative } from '@/lib/format';

interface AdminPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AdminPageProps): Promise<Metadata> {
  const { locale } = await params;
  return adminMetadata(locale, 'admin');
}

export default async function AdminPage({ params }: AdminPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const { token } = await requireAdmin();
  const [t, result] = await Promise.all([
    getTranslations('admin'),
    callApi<AdminOverview>('/v1/admin/overview', { token }),
  ]);
  if (!result.ok) {
    throw new Error(`admin overview failed: ${result.body.error}`);
  }
  const { totals, recentUsers, recentActions } = result.data;
  const now = new Date().toISOString();
  const number = (value: number) => formatNumber(value, locale);

  const totalUsers = Math.max(totals.users, 1);
  const pct = (value: number) => Math.round((value / totalUsers) * 100);
  const verifiedPct = pct(totals.verified);
  const pendingPct = pct(totals.pending);
  const suspendedPct = pct(totals.suspended);

  const kpis = [
    {
      key: 'users',
      label: t('overview.totals.users'),
      value: number(totals.users),
      sub: t('overview.totals.breakdown', {
        verified: number(totals.verified),
        admins: number(totals.admins),
      }),
      accent: 'text-fg-primary',
      badge: 'bg-brand-soft text-brand-soft-text',
      border: 'border-brand-solid/35',
      icon: Users,
    },
    {
      key: 'signedInPlayers',
      label: t('overview.totals.signedInPlayers'),
      value: number(totals.signedInPlayers),
      sub: `${pct(totals.signedInPlayers)}%`,
      accent: 'text-cyan-text',
      badge: 'bg-cyan-soft text-cyan-text',
      border: 'border-border-subtle',
      icon: Activity,
    },
    {
      key: 'joinedThisWeek',
      label: t('overview.totals.joinedThisWeek'),
      value: number(totals.joinedThisWeek),
      sub: `+${number(totals.joinedThisWeek)}`,
      accent: 'text-mint-text',
      badge: 'bg-mint-soft text-mint-text',
      border: 'border-border-subtle',
      icon: UserPlus,
    },
    {
      key: 'pending',
      label: t('overview.totals.pending'),
      value: number(totals.pending),
      sub: `${t('overview.totals.suspended')}: ${number(totals.suspended)}`,
      accent: 'text-yellow-text',
      badge: 'bg-yellow-soft text-yellow-text',
      border: 'border-border-subtle',
      icon: Clock,
    },
  ] as const;

  const segments = [
    {
      key: 'verified',
      href: '/admin/users?filter=verified',
      label: t('users.filters.verified'),
      count: totals.verified,
      percent: verifiedPct,
      bar: 'bg-mint-solid',
      dot: 'bg-mint-solid',
      icon: UserCheck,
    },
    {
      key: 'pending',
      href: '/admin/users?filter=pending',
      label: t('users.filters.pending'),
      count: totals.pending,
      percent: pendingPct,
      bar: 'bg-yellow-solid',
      dot: 'bg-yellow-solid',
      icon: Clock,
    },
    {
      key: 'suspended',
      href: '/admin/users?filter=suspended',
      label: t('users.filters.suspended'),
      count: totals.suspended,
      percent: suspendedPct,
      bar: 'bg-coral-solid',
      dot: 'bg-coral-solid',
      icon: Ban,
    },
    {
      key: 'admins',
      href: '/admin/users?filter=admins',
      label: t('overview.totals.admins'),
      count: totals.admins,
      percent: pct(totals.admins),
      bar: null,
      dot: 'bg-brand-solid',
      icon: ShieldCheck,
    },
  ] as const;

  const quickLinks = [
    {
      href: '/admin/users',
      label: t('tabs.users'),
      value: number(totals.users),
      icon: Users,
      tone: 'bg-brand-soft text-brand-soft-text',
    },
    {
      href: '/admin/reports',
      label: t('tabs.reports'),
      value: t('reports.title'),
      icon: Flag,
      tone: 'bg-coral-soft text-coral-text',
    },
    {
      href: '/admin/users?filter=pending',
      label: t('overview.totals.pending'),
      value: number(totals.pending),
      icon: Clock,
      tone: 'bg-yellow-soft text-yellow-text',
    },
    {
      href: '/admin/users?filter=suspended',
      label: t('overview.totals.suspended'),
      value: number(totals.suspended),
      icon: Ban,
      tone: 'bg-surface-overlay text-fg-secondary',
    },
  ] as const;

  return (
    <div className="flex flex-col gap-8">
      <AdminHeader section="overview" title={t('overview.title')} lead={t('overview.lead')} />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.key}
              className={`flex flex-col justify-between gap-4 rounded-2xl border ${kpi.border} bg-surface-raised p-5 shadow-raised`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-label-sm text-fg-muted uppercase">{kpi.label}</p>
                <span className={`flex size-8 items-center justify-center rounded-lg ${kpi.badge}`}>
                  <Icon aria-hidden className="size-4" />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p
                  className={`font-display text-display-md leading-none tabular-nums ${kpi.accent}`}
                >
                  {kpi.value}
                </p>
                <p className="truncate text-label-sm text-fg-muted">{kpi.sub}</p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border-subtle bg-surface-raised p-5 shadow-raised">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-title-md text-fg-primary">
              {t('overview.totals.users')}
            </h2>
            <span className="font-display text-label-md text-fg-muted tabular-nums">
              {number(totals.users)}
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-surface-sunken">
            {segments
              .filter((segment) => segment.bar !== null && segment.count > 0)
              .map((segment) => (
                <div
                  key={segment.key}
                  style={{ width: `${Math.max(segment.percent, 2)}%` }}
                  className={`h-full ${segment.bar} transition-[width] duration-300`}
                  title={`${segment.label}: ${number(segment.count)}`}
                />
              ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {segments.map((segment) => (
              <Link
                key={segment.key}
                href={segment.href}
                className="group flex flex-col gap-1 rounded-xl border border-border-subtle bg-surface-sunken/60 p-3 transition-colors hover:border-border-strong hover:bg-surface-overlay/70"
              >
                <span className="flex items-center gap-1.5 text-label-sm text-fg-muted">
                  <span aria-hidden className={`size-2 rounded-full ${segment.dot}`} />
                  <span className="truncate">{segment.label}</span>
                </span>
                <span className="font-display text-title-sm text-fg-primary tabular-nums">
                  {number(segment.count)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-border-subtle bg-surface-raised p-4 shadow-raised transition-[border-color,transform] duration-(--pn-duration-fast) hover:-translate-y-0.5 hover:border-border-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex size-8 items-center justify-center rounded-lg ${item.tone}`}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 text-fg-muted transition-transform duration-(--pn-duration-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-primary"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-label-sm text-fg-muted">{item.label}</p>
                  <p className="truncate font-display text-title-sm text-fg-primary tabular-nums">
                    {item.value}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="flex flex-col gap-4">
          <SectionHeader
            title={t('overview.recentUsers')}
            href="/admin/users"
            linkLabel={t('overview.viewAll')}
          />
          {recentUsers.length === 0 ? (
            <EmptyState title={t('overview.noUsers')} />
          ) : (
            <ul className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface-raised shadow-raised">
              {recentUsers.map((user) => (
                <li
                  key={user.username}
                  className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-overlay/50"
                >
                  <Avatar
                    name={`${user.firstName} ${user.lastName}`}
                    seed={user.username}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-label-md text-fg-primary">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="truncate text-label-sm text-fg-muted">@{user.username}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <UserStatus user={user} />
                    <time dateTime={user.createdAt} className="text-label-sm text-fg-muted">
                      {formatRelative(user.createdAt, locale, now)}
                    </time>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeader title={t('overview.recentActions')} />
          {recentActions.length === 0 ? (
            <EmptyState title={t('overview.noActions')} />
          ) : (
            <div className="rounded-2xl border border-border-subtle bg-surface-raised p-5 shadow-raised">
              <ol className="flex flex-col gap-4 border-l border-border-subtle pl-5">
                {recentActions.map((entry) => (
                  <li
                    key={`${entry.createdAt}-${entry.targetUsername}`}
                    className="relative flex flex-col gap-0.5 before:absolute before:top-1.5 before:-left-[25px] before:size-2 before:rounded-full before:bg-brand-solid before:ring-4 before:ring-surface-raised"
                  >
                    <p className="text-body-sm text-fg-secondary">
                      {t.rich(`log.${entry.action}`, {
                        actor: entry.actorUsername,
                        target: entry.targetUsername,
                        b: (chunks) => (
                          <strong className="font-semibold text-fg-primary">{chunks}</strong>
                        ),
                      })}
                    </p>
                    <time dateTime={entry.createdAt} className="text-label-sm text-fg-muted">
                      {formatRelative(entry.createdAt, locale, now)}
                    </time>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

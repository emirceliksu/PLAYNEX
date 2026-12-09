import { getTranslations } from 'next-intl/server';

import { AdminTabs } from './admin-tabs';

interface AdminHeaderProps {
  section: 'overview' | 'users' | 'reports';
  title: string;
  lead: string;
}

const sections = [
  { key: 'overview', href: '/admin' },
  { key: 'users', href: '/admin/users' },
  { key: 'reports', href: '/admin/reports' },
] as const;

export async function AdminHeader({ section, title, lead }: AdminHeaderProps) {
  const t = await getTranslations('admin');

  return (
    <header className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p className="inline-flex items-center gap-2 self-start rounded-full border border-border-subtle bg-surface-sunken px-3 py-1 font-display text-label-sm font-semibold tracking-wider text-yellow-text uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-yellow-solid" />
          {t('eyebrow')}
        </p>
        <h1 className="font-display text-display-md">{title}</h1>
        <p className="max-w-prose text-body-md text-fg-secondary">{lead}</p>
      </div>
      <AdminTabs
        label={t('tabs.label')}
        items={sections.map((item) => ({
          key: item.key,
          href: item.href,
          label: t(`tabs.${item.key}`),
          current: item.key === section,
        }))}
      />
    </header>
  );
}

'use client';

import {
  Avatar,
  IconButton,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@playnex/ui';
import { Bell, X } from 'lucide-react';

interface NotificationItem {
  id: string;
  actor: string;
  actorSeed: string;
  text: string;
  when: string;
  unread: boolean;
}

interface NotificationsButtonProps {
  label: string;
  emptyLabel: string;
  closeLabel: string;
  items: NotificationItem[];
}

export function NotificationsButton({
  label,
  emptyLabel,
  closeLabel,
  items,
}: NotificationsButtonProps) {
  const unread = items.filter((item) => item.unread).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <IconButton label={unread > 0 ? `${label} (${unread})` : label} className="relative">
          <Bell />
          {unread > 0 ? (
            <span
              aria-hidden
              className="absolute top-2 right-2 size-2 rounded-full bg-pink-solid ring-2 ring-surface-canvas"
            />
          ) : null}
        </IconButton>
      </PopoverTrigger>
      <PopoverContent>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-title-sm text-fg-primary">{label}</h2>
          <PopoverClose asChild>
            <IconButton label={closeLabel} size="sm" className="-my-1 -mr-1.5 size-8">
              <X className="size-4" />
            </IconButton>
          </PopoverClose>
        </div>
        {items.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border-subtle px-3 py-5 text-center text-body-sm text-fg-muted">
            {emptyLabel}
          </p>
        ) : null}
        {items.length > 0 ? (
          <ul className="-mx-1.5 flex max-h-80 flex-col gap-0.5 overflow-y-auto">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface-raised"
              >
                <Avatar name={item.actor} seed={item.actorSeed} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-body-sm text-fg-primary">
                    <span className="font-semibold">{item.actor}</span> {item.text}
                  </p>
                  <p className="text-label-sm text-fg-muted">{item.when}</p>
                </div>
                {item.unread ? (
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-pink-solid" />
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}

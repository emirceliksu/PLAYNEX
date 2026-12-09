'use client';

import type { GameCategory, GameDimension, GameMode } from '@playnex/shared-types';
import {
  Button,
  SearchInput,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@playnex/ui';
import { X } from 'lucide-react';
import { useState } from 'react';

import { useRouter } from '@/i18n/navigation';

export interface CatalogFilters {
  q: string;
  category: GameCategory | 'all';
  dimension: GameDimension | 'all';
  mode: GameMode | 'all';
  sort: 'popular' | 'new';
}

interface FilterBarProps {
  filters: CatalogFilters;
  labels: {
    search: string;
    category: string;
    dimension: string;
    mode: string;
    sort: string;
    clear: string;
    categories: Record<string, string>;
    dimensions: Record<string, string>;
    modes: Record<string, string>;
    sorts: Record<string, string>;
  };
}

function toQuery(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set('q', filters.q.trim());
  if (filters.category !== 'all') params.set('category', filters.category);
  if (filters.dimension !== 'all') params.set('dimension', filters.dimension);
  if (filters.mode !== 'all') params.set('mode', filters.mode);
  if (filters.sort !== 'popular') params.set('sort', filters.sort);
  const query = params.toString();
  return query ? `/games?${query}` : '/games';
}

interface FilterSelectProps {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
}

function FilterSelect({ label, value, options, onChange }: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="min-w-32 flex-1 sm:flex-none">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(options).map(([key, text]) => (
          <SelectItem key={key} value={key}>
            {text}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function FilterBar({ filters, labels }: FilterBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(filters.q);
  const isFiltered =
    filters.q !== '' ||
    filters.category !== 'all' ||
    filters.dimension !== 'all' ||
    filters.mode !== 'all';

  const apply = (next: Partial<CatalogFilters>) => {
    router.replace(toQuery({ ...filters, q: query, ...next }));
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <form
        role="search"
        aria-label={labels.search}
        className="flex min-w-0 flex-1 gap-2 lg:max-w-xs"
        onSubmit={(event) => {
          event.preventDefault();
          apply({ q: query });
        }}
      >
        <SearchInput
          label={labels.search}
          placeholder={labels.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="flex-1"
          autoComplete="off"
        />
      </form>
      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          label={labels.category}
          value={filters.category}
          options={labels.categories}
          onChange={(value) => apply({ category: value as CatalogFilters['category'] })}
        />
        <FilterSelect
          label={labels.mode}
          value={filters.mode}
          options={labels.modes}
          onChange={(value) => apply({ mode: value as CatalogFilters['mode'] })}
        />
        <FilterSelect
          label={labels.dimension}
          value={filters.dimension}
          options={labels.dimensions}
          onChange={(value) => apply({ dimension: value as CatalogFilters['dimension'] })}
        />
        <FilterSelect
          label={labels.sort}
          value={filters.sort}
          options={labels.sorts}
          onChange={(value) => apply({ sort: value === 'new' ? 'new' : 'popular' })}
        />
        {isFiltered ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-10 px-3 text-fg-muted hover:text-fg-primary"
            onClick={() => {
              setQuery('');
              router.replace('/games');
            }}
          >
            <X aria-hidden className="size-4" />
            {labels.clear}
          </Button>
        ) : null}
      </div>
    </div>
  );
}

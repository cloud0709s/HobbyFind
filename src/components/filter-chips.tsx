'use client';

import { HOBBY_FILTERS, type HobbyFilter } from '@/features/hobby/constants/categories';
import { cn } from '@/lib/utils';

type FilterChipsProps = {
  value: HobbyFilter;
  onChange: (value: HobbyFilter) => void;
};

export function FilterChips({ value, onChange }: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label="대분류 필터"
      className="flex gap-2 overflow-x-auto pb-6 scrollbar-none"
    >
      {HOBBY_FILTERS.map((filter) => {
        const selected = value === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(filter.value)}
            className={cn(
              'h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2',
              selected
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-surface text-ink hover:border-ink',
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}

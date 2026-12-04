'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, Dumbbell, Palette } from 'lucide-react';

import { cn } from '@/lib/utils';

const CATEGORY_TABS = [
  { href: '/category/sports', label: '운동형', icon: Dumbbell },
  { href: '/category/intelligence', label: '지능형', icon: Brain },
  { href: '/category/art', label: '예술형', icon: Palette },
] as const;

type CategoryTabsProps = {
  className?: string;
};

export function CategoryTabs({ className }: CategoryTabsProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="카테고리"
      className={cn('flex gap-1 overflow-x-auto scrollbar-none', className)}
    >
      {CATEGORY_TABS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-11 shrink-0 flex-col items-center gap-1 border-b-2 px-3 pb-2 pt-1 text-xs font-medium transition-colors duration-200 ease-out',
              active
                ? 'border-ink text-ink'
                : 'border-transparent text-ink-secondary hover:border-line hover:text-ink',
            )}
          >
            <Icon className="h-6 w-6" strokeWidth={1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

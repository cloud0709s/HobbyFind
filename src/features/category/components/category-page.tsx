'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

import { Container } from '@/components/container';
import { HobbyGrid } from '@/components/hobby-grid';
import { Button } from '@/components/ui/button';
import type { CategorySlug, Hobby } from '@/features/hobby/constants/categories';
import { cn } from '@/lib/utils';

const CATEGORY_LIST_ID = 'category-hobbies';

const CATEGORY_HERO = {
  sports: {
    badge: '새로운 운동을 발견하세요',
    accent: '운동형 취미',
    gradient: 'bg-gradient-to-b from-sports-50 to-surface',
    badgeClass: 'border-sports-500/30 text-sports-500',
    accentClass: 'text-sports-500',
    solidButtonClass: 'bg-sports-500 hover:bg-sports-500/90',
    outlineButtonClass: 'border-sports-500 text-sports-500 hover:border-sports-500 hover:bg-sports-50',
  },
  intelligence: {
    badge: '새로운 배움을 발견하세요',
    accent: '지능형 취미',
    gradient: 'bg-gradient-to-b from-intelligence-50 to-surface',
    badgeClass: 'border-intelligence-500/30 text-intelligence-500',
    accentClass: 'text-intelligence-500',
    solidButtonClass: 'bg-intelligence-500 hover:bg-intelligence-500/90',
    outlineButtonClass:
      'border-intelligence-500 text-intelligence-500 hover:border-intelligence-500 hover:bg-intelligence-50',
  },
  art: {
    badge: '새로운 표현을 발견하세요',
    accent: '예술형 취미',
    gradient: 'bg-gradient-to-b from-art-50 to-surface',
    badgeClass: 'border-art-500/30 text-art-500',
    accentClass: 'text-art-500',
    solidButtonClass: 'bg-art-500 hover:bg-art-500/90',
    outlineButtonClass: 'border-art-500 text-art-500 hover:border-art-500 hover:bg-art-50',
  },
} as const satisfies Record<
  CategorySlug,
  {
    badge: string;
    accent: string;
    gradient: string;
    badgeClass: string;
    accentClass: string;
    solidButtonClass: string;
    outlineButtonClass: string;
  }
>;

type CategoryPageProps = {
  category: {
    slug: CategorySlug;
    name: string;
    description: string;
  };
  hobbies: Hobby[];
  bookmarkedIds: number[];
};

export function CategoryPage({ category, hobbies, bookmarkedIds }: CategoryPageProps) {
  const hero = CATEGORY_HERO[category.slug];
  const shouldReduceMotion = useReducedMotion();
  const listSectionRef = useRef<HTMLElement>(null);
  const stats = [
    { value: String(hobbies.length), label: '다양한 취미' },
    { value: category.name, label: '카테고리' },
    { value: '∞', label: '가능성' },
  ];

  const scrollToList = () => {
    listSectionRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <motion.section
        className={cn('hero', hero.gradient)}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Container className="flex flex-col items-center py-16 text-center md:py-24">
          <p
            className={cn(
              'rounded-full border bg-surface px-3 py-1 text-sm font-medium',
              hero.badgeClass,
            )}
          >
            {hero.badge}
          </p>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            당신만의
            <br />
            <span className={hero.accentClass}>{hero.accent}</span>를 찾아보세요
          </h1>
          <p className="mt-3 max-w-[560px] text-base text-ink-secondary">{category.description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Button className={cn('h-12 px-6', hero.solidButtonClass)} onClick={scrollToList}>
              취미 탐색하기 →
            </Button>
            <Button asChild variant="outline" className={cn('h-12 px-6', hero.outlineButtonClass)}>
              <Link href="/signup">회원가입</Link>
            </Button>
          </div>
          <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-sm text-ink-secondary">{stat.label}</dt>
                <dd className="order-1 text-3xl font-bold tracking-tight text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </motion.section>
      <section
        id={CATEGORY_LIST_ID}
        ref={listSectionRef}
        aria-label={`${category.name} 취미`}
        className="scroll-mt-24 py-16"
      >
        <Container>
          <HobbyGrid hobbies={hobbies} bookmarkedIds={bookmarkedIds} />
        </Container>
      </section>
    </>
  );
}

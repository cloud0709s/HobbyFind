'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

import { Container } from '@/components/container';
import { FilterChips } from '@/components/filter-chips';
import { HobbyGrid } from '@/components/hobby-grid';
import { Button } from '@/components/ui/button';
import type { Hobby, HobbyFilter } from '@/features/hobby/constants/categories';

type HomePageProps = {
  hobbies: Hobby[];
  bookmarkedIds: number[];
};

const HOBBY_EXPLORE_SECTION_ID = 'hobby-explore';

const HERO_STATS = [
  { value: '18+', label: '다양한 취미' },
  { value: '3', label: '카테고리' },
  { value: '∞', label: '가능성' },
] as const;

export function HomePage({ hobbies, bookmarkedIds }: HomePageProps) {
  const [filter, setFilter] = useState<HobbyFilter>('all');
  const shouldReduceMotion = useReducedMotion();
  const exploreSectionRef = useRef<HTMLElement>(null);
  const visibleHobbies =
    filter === 'all' ? hobbies : hobbies.filter((hobby) => hobby.category === filter);

  const scrollToExplore = () => {
    exploreSectionRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <motion.section
        className="hero bg-gradient-to-b from-brand-50 to-surface"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Container className="flex flex-col items-center py-16 text-center md:py-24">
          <p className="rounded-full border border-brand-200 bg-surface px-3 py-1 text-sm font-medium text-brand-500">
            새로운 취미를 발견하세요
          </p>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-ink md:text-4xl">
            당신만의
            <br />
            <span className="text-brand-500">특별한 취미</span>를 찾아보세요
          </h1>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Button className="h-12 px-6" onClick={scrollToExplore}>
              취미 탐색하기 →
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 border-brand-500 px-6 text-brand-500 hover:border-brand-500 hover:bg-brand-50"
            >
              <Link href="/signup">회원가입</Link>
            </Button>
          </div>
          <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-sm text-ink-secondary">{stat.label}</dt>
                <dd className="order-1 text-3xl font-bold tracking-tight text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </motion.section>
      <section
        id={HOBBY_EXPLORE_SECTION_ID}
        ref={exploreSectionRef}
        aria-label="취미 탐색"
        className="scroll-mt-24 bg-surface-subtle py-16"
      >
        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-[22px] font-semibold text-ink">카테고리별 취미 탐색</h2>
            <p className="mt-3 text-base text-ink-secondary">
              운동형·지능형·예술형 취미를 한곳에서 둘러보세요
            </p>
          </div>
          <FilterChips value={filter} onChange={setFilter} />
          <HobbyGrid hobbies={visibleHobbies} bookmarkedIds={bookmarkedIds} />
        </Container>
      </section>
    </>
  );
}

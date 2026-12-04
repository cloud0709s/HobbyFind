'use client';

import { useState } from 'react';
import Link from 'next/link';

import { HobbyCard } from '@/components/hobby-card';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';
import { BookmarkChart } from '@/features/mypage/components/bookmark-chart';
import type { Hobby } from '@/features/hobby/constants/categories';
import { cn } from '@/lib/utils';

type MyPageProps = {
  username: string;
  hobbies: Hobby[];
};

const REMOVE_DELAY_MS = 150;

export function MyPage({ username, hobbies }: MyPageProps) {
  const [items, setItems] = useState(hobbies);
  const [fadingIds, setFadingIds] = useState<number[]>([]);

  const handleBookmarkedChange = (hobbyId: number, bookmarked: boolean) => {
    if (bookmarked || fadingIds.includes(hobbyId)) return;

    setFadingIds((current) => [...current, hobbyId]);
    window.setTimeout(() => {
      setItems((current) => current.filter((hobby) => hobby.id !== hobbyId));
      setFadingIds((current) => current.filter((id) => id !== hobbyId));
    }, REMOVE_DELAY_MS);
  };

  const isEmpty = items.length === 0;

  return (
    <Container className="animate-in fade-in pb-8 duration-150">
      <h1 className="pb-6 pt-10 text-3xl font-bold text-ink">{username}님의 마이페이지</h1>
      <div className={cn('grid gap-6', !isEmpty && 'md:grid-cols-[240px_1fr]')}>
        <section className="rounded-xl border border-line bg-surface p-6 md:max-w-[240px]">
          <p className="text-4xl font-bold tracking-tight text-ink">{items.length}</p>
          <p className="mt-2 text-sm text-ink-secondary">북마크</p>
        </section>
        {isEmpty ? null : <BookmarkChart hobbies={items} />}
      </div>
      {isEmpty ? (
        <div className="mt-12 rounded-xl bg-surface-subtle py-16 text-center">
          <p className="text-base text-ink">아직 북마크한 취미가 없어요</p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/">취미 둘러보기</Link>
          </Button>
        </div>
      ) : (
        <section className="mt-12">
          <h2 className="mb-6 text-[22px] font-semibold text-ink">북마크한 취미</h2>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {items.map((hobby) => (
              <div
                key={hobby.id}
                className={cn(
                  'transition-opacity duration-150',
                  fadingIds.includes(hobby.id) && 'opacity-0',
                )}
              >
                <HobbyCard
                  hobby={hobby}
                  isBookmarked
                  onBookmarkedChange={handleBookmarkedChange}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}

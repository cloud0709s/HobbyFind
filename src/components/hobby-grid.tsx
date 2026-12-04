'use client';

import { HobbyCard } from '@/components/hobby-card';
import type { Hobby } from '@/features/hobby/constants/categories';

type HobbyGridProps = {
  hobbies: Hobby[];
  bookmarkedIds: number[];
};

export function HobbyGrid({ hobbies, bookmarkedIds }: HobbyGridProps) {
  const bookmarked = new Set(bookmarkedIds);

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} isBookmarked={bookmarked.has(hobby.id)} />
      ))}
    </div>
  );
}

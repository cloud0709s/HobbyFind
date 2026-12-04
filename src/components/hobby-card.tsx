'use client';

import { BookmarkButton } from '@/components/bookmark-button';
import {
  CATEGORY_BADGE,
  CATEGORY_THUMBNAIL,
  type Hobby,
} from '@/features/hobby/constants/categories';
import { cn } from '@/lib/utils';

type HobbyCardProps = {
  hobby: Hobby;
  isBookmarked: boolean;
  onBookmarkedChange?: (hobbyId: number, bookmarked: boolean) => void;
};

const HOBBY_THUMBNAILS: Record<number, string> = {
  1: '/thumbnails/running.jpg',
  2: '/thumbnails/yoga.jpg',
  3: '/thumbnails/swimming.jpg',
  4: '/thumbnails/cycling.jpg',
  5: '/thumbnails/climbing.jpg',
  6: '/thumbnails/dance.jpg',
  7: '/thumbnails/reading.jpg',
  8: '/thumbnails/puzzle.jpg',
  9: '/thumbnails/chess.jpg',
  10: '/thumbnails/programming.jpg',
  11: '/thumbnails/foreign_language_learning.jpg',
  12: '/thumbnails/photography.jpg',
  13: '/thumbnails/drawing.jpg',
  14: '/thumbnails/instrument_playing.jpg',
  15: '/thumbnails/cooking.jpg',
  16: '/thumbnails/calligraphy.jpg',
  17: '/thumbnails/pottery.jpg',
  18: '/thumbnails/gardening.jpg',
};

function getHobbyImageUrl(hobbyId: number) {
  return HOBBY_THUMBNAILS[hobbyId] ?? '/thumbnails/running.jpg';
}

export function HobbyCard({ hobby, isBookmarked, onBookmarkedChange }: HobbyCardProps) {
  return (
    <article className="group cursor-default">
      <div
        className={cn(
          'relative aspect-[4/3] overflow-hidden rounded-xl transition-shadow duration-200 ease-out group-hover:shadow-card',
          CATEGORY_THUMBNAIL[hobby.category],
        )}
      >
        <div className="h-full w-full origin-center transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transform-none">
          <img
            src={getHobbyImageUrl(hobby.id)}
            alt={`${hobby.name} 예시 사진`}
            width={960}
            height={640}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <BookmarkButton
          hobbyId={hobby.id}
          isBookmarked={isBookmarked}
          onBookmarkedChange={onBookmarkedChange}
        />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink">{hobby.name}</h3>
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
            CATEGORY_BADGE[hobby.category],
          )}
        >
          {hobby.categoryName}
        </span>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-ink-secondary">{hobby.description}</p>
    </article>
  );
}

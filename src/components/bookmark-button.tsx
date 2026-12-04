'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { Heart } from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type BookmarkButtonProps = {
  hobbyId: number;
  isBookmarked: boolean;
  onBookmarkedChange?: (hobbyId: number, bookmarked: boolean) => void;
};

class BookmarkRequestError extends Error {
  status: number;

  constructor(status: number) {
    super('bookmark failed');
    this.status = status;
  }
}

async function requestBookmark(hobbyId: number, bookmarked: boolean) {
  const response = await fetch('/api/bookmarks', {
    method: bookmarked ? 'POST' : 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ hobbyId }),
  });

  if (!response.ok) {
    throw new BookmarkRequestError(response.status);
  }
}

export function BookmarkButton({
  hobbyId,
  isBookmarked,
  onBookmarkedChange,
}: BookmarkButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [bookmarked, setBookmarked] = useState(isBookmarked);

  const mutation = useMutation({
    mutationFn: (next: boolean) => requestBookmark(hobbyId, next),
    onMutate: (next) => {
      setBookmarked(next);
    },
    onSuccess: (_data, next) => {
      onBookmarkedChange?.(hobbyId, next);
    },
    onError: (error, next) => {
      setBookmarked(!next);
      const sessionExpired = error instanceof BookmarkRequestError && error.status === 401;
      toast({
        duration: 3000,
        description: sessionExpired ? '다시 로그인해 주세요.' : '잠시 후 다시 시도해 주세요.',
        className: 'rounded-lg border-none bg-ink px-4 py-3 text-sm text-white',
      });
      if (sessionExpired) {
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      }
    },
  });

  const handleClick = () => {
    if (!session) {
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (mutation.isPending) return;
    mutation.mutate(!bookmarked);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={mutation.isPending}
      aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
      aria-pressed={bookmarked}
      className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full transition-transform duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 active:scale-90 disabled:opacity-70 motion-reduce:transform-none"
    >
      <Heart
        className={cn(
          'h-6 w-6 stroke-white stroke-2 drop-shadow',
          bookmarked ? 'fill-brand-500' : 'fill-black/40',
        )}
      />
    </button>
  );
}

'use client';

import { Container } from '@/components/container';

export default function Loading() {
  return (
    <Container className="pt-10">
      <div className="h-10 w-64 max-w-full animate-pulse rounded-lg bg-surface-subtle" />
      <div className="mt-6 grid gap-6 md:grid-cols-[240px_1fr]">
        <div className="h-28 animate-pulse rounded-xl bg-surface-subtle" />
        <div className="h-40 animate-pulse rounded-xl bg-surface-subtle" />
      </div>
      <div className="mt-12 h-7 w-40 animate-pulse rounded bg-surface-subtle" />
      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index}>
            <div className="aspect-[4/3] animate-pulse rounded-xl bg-surface-subtle" />
            <div className="mt-3 h-5 w-2/3 animate-pulse rounded bg-surface-subtle" />
          </div>
        ))}
      </div>
    </Container>
  );
}

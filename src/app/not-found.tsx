'use client';

import Link from 'next/link';

import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <Container className="pt-16">
      <div className="rounded-xl bg-surface-subtle py-16 text-center">
        <p className="text-base text-ink">찾는 페이지가 없어요.</p>
        <Button asChild className="mt-6">
          <Link href="/">홈으로 이동</Link>
        </Button>
      </div>
    </Container>
  );
}

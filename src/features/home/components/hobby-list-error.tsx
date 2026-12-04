'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/container';

export function HobbyListError() {
  const router = useRouter();

  return (
    <Container className="pt-16">
      <div className="rounded-xl bg-surface-subtle py-16 text-center">
        <p className="text-base text-ink">취미 목록을 불러오지 못했어요. 다시 시도해 주세요.</p>
        <Button className="mt-6" onClick={() => router.refresh()}>
          다시 시도
        </Button>
      </div>
    </Container>
  );
}

'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';

import { Button } from '@/components/ui/button';
import { CategoryTabs } from '@/components/category-tabs';
import { Container } from '@/components/container';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

type AuthNavProps = {
  className?: string;
  stacked?: boolean;
};

function AuthLink({
  href,
  label,
  variant,
  className,
  inSheet,
}: {
  href: string;
  label: string;
  variant: 'ghost' | 'secondary' | 'outline';
  className?: string;
  inSheet: boolean;
}) {
  const button = (
    <Button variant={variant} asChild className={className}>
      <Link href={href}>{label}</Link>
    </Button>
  );

  if (!inSheet) return button;

  return <SheetClose asChild>{button}</SheetClose>;
}

function AuthNav({ className, stacked = false }: AuthNavProps) {
  const { data: session } = useSession();
  const buttonClass = stacked ? 'w-full' : undefined;
  const inSheet = stacked;

  if (session) {
    const logout = (
      <Button
        variant="ghost"
        className={buttonClass}
        onClick={() => signOut({ callbackUrl: '/' })}
      >
        로그아웃
      </Button>
    );

    return (
      <nav className={cn('flex items-center gap-2', stacked && 'flex-col', className)}>
        <AuthLink
          href="/mypage"
          label="마이페이지"
          variant="outline"
          className={buttonClass}
          inSheet={inSheet}
        />
        {inSheet ? <SheetClose asChild>{logout}</SheetClose> : logout}
      </nav>
    );
  }

  return (
    <nav className={cn('flex items-center gap-2', stacked && 'flex-col', className)}>
      <AuthLink href="/login" label="로그인" variant="ghost" className={buttonClass} inSheet={inSheet} />
      <AuthLink
        href="/signup"
        label="회원가입"
        variant="secondary"
        className={buttonClass}
        inSheet={inSheet}
      />
    </nav>
  );
}

export function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-[22px] font-bold text-brand-500">
          HobbyFind
        </Link>
        <CategoryTabs className="hidden md:flex" />
        <div className="hidden md:block">
          <AuthNav />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="메뉴 열기">
              <Menu className="h-6 w-6" strokeWidth={1.75} />
            </Button>
          </SheetTrigger>
          <SheetContent className="bg-surface">
            <SheetHeader>
              <SheetTitle className="text-base font-semibold text-ink">메뉴</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <AuthNav stacked />
            </div>
          </SheetContent>
        </Sheet>
      </Container>
      <Container>
        <CategoryTabs className="flex pb-2 md:hidden" />
      </Container>
    </header>
  );
}

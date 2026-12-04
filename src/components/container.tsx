'use client';

import { cn } from '@/lib/utils';

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1280px] px-6 md:px-10 2xl:max-w-[1440px]',
        className,
      )}
    >
      {children}
    </div>
  );
}

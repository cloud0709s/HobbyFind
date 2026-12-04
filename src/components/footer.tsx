'use client';

import Link from 'next/link';

import { Container } from '@/components/container';

const FOOTER_LINKS = [
  { href: '/category/sports', label: '운동형' },
  { href: '/category/intelligence', label: '지능형' },
  { href: '/category/art', label: '예술형' },
  { href: '/terms', label: '약관' },
] as const;

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface-subtle">
      <Container className="flex flex-col gap-4 py-10 text-sm text-ink-secondary md:flex-row md:items-center md:justify-between">
        <p>© 2026 HobbyFind</p>
        <nav aria-label="하단 링크" className="flex gap-6">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}

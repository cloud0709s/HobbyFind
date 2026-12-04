import type { Metadata } from 'next';

import { AuthProvider } from '@/components/auth/auth-provider';
import { Footer } from '@/components/footer';
import { Topbar } from '@/components/topbar';
import { Toaster } from '@/components/ui/toaster';
import Providers from './providers';
import './globals.css';

const PRETENDARD_STYLESHEET =
  'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';

export const metadata: Metadata = {
  title: 'HobbyFind',
  description: '나에게 맞는 취미를 찾아보세요',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={PRETENDARD_STYLESHEET} />
      </head>
      <body className="antialiased">
        <Providers>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              <Topbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <Toaster />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}

import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { LoginForm } from '@/features/auth/components/login-form';
import { getSafeRedirect } from '@/features/auth/schema';
import { authOptions } from '@/lib/auth';

type LoginPageProps = {
  searchParams: Promise<{ redirect?: string }>;
};

export default async function Page({ searchParams }: LoginPageProps) {
  const session = await getServerSession(authOptions);

  if (session?.user?.id) {
    redirect('/');
  }

  const params = await searchParams;

  return <LoginForm redirectTo={getSafeRedirect(params.redirect)} />;
}

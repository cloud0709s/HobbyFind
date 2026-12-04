import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { SignupForm } from '@/features/auth/components/signup-form';
import { getSafeRedirect } from '@/features/auth/schema';
import { authOptions } from '@/lib/auth';

type SignupPageProps = {
  searchParams: Promise<{ redirect?: string }>;
};

export default async function Page({ searchParams }: SignupPageProps) {
  const session = await getServerSession(authOptions);

  if (session?.user?.id) {
    redirect('/');
  }

  const params = await searchParams;

  return <SignupForm redirectTo={getSafeRedirect(params.redirect)} />;
}

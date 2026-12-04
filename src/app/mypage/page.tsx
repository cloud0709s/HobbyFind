import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { MyPage } from '@/features/mypage/components/my-page';
import { MyPageError } from '@/features/mypage/components/my-page-error';
import { getMyBookmarks } from '@/features/mypage/api';
import { authOptions } from '@/lib/auth';

export default async function Page() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect('/login?redirect=/mypage');
  }

  const result = await getMyBookmarks(session.user.id);

  if (!result.ok) {
    return <MyPageError />;
  }

  return <MyPage username={session.user.name ?? '회원'} hobbies={result.hobbies} />;
}

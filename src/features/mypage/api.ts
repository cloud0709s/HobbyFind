import 'server-only';

import { HOBBIES } from '@/features/hobby/constants/hobbies';
import type { Hobby } from '@/features/hobby/constants/categories';
import { createClient } from '@/lib/supabase/server';

type BookmarkQueryResult = { ok: true; hobbies: Hobby[] } | { ok: false };

export async function getMyBookmarks(userId: string): Promise<BookmarkQueryResult> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('bookmarks')
      .select('hobby_id, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('마이페이지 북마크 조회 실패', error.message);
      return { ok: false };
    }

    const hobbies = (data ?? []).flatMap((row) => {
      const hobby = HOBBIES.find((item) => item.id === row.hobby_id);
      return hobby ? [hobby] : [];
    });

    return { ok: true, hobbies };
  } catch (error) {
    console.error('마이페이지 북마크 조회 실패', error);
    return { ok: false };
  }
}

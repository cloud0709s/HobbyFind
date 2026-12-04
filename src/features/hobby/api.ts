import 'server-only';

import { getServerSession } from 'next-auth';

import { HOBBIES } from '@/features/hobby/constants/hobbies';
import { isCategorySlug, type Hobby } from '@/features/hobby/constants/categories';
import { authOptions } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

const MISSING_TABLE_CODE = 'PGRST205';

type HobbyQueryResult = { ok: true; hobbies: Hobby[] } | { ok: false };

type HobbyRow = {
  id: number;
  name: string;
  description: string;
  categories: { slug: string; name: string } | { slug: string; name: string }[];
};

function toHobby(row: HobbyRow): Hobby | null {
  const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
  if (!category || !isCategorySlug(category.slug)) return null;

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    category: category.slug,
    categoryName: category.name,
  };
}

function canUseSeed(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  if (error.code === MISSING_TABLE_CODE) return true;
  return error.message?.includes('schema cache') ?? false;
}

export async function getHobbies(): Promise<HobbyQueryResult> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('hobbies')
      .select('id, name, description, categories!inner(slug, name)')
      .order('id');

    if (error) {
      if (canUseSeed(error)) return { ok: true, hobbies: HOBBIES };
      console.error('취미 목록 조회 실패', error.message);
      return { ok: false };
    }

    const hobbies = ((data ?? []) as HobbyRow[])
      .map(toHobby)
      .filter((hobby): hobby is Hobby => hobby !== null);

    if (hobbies.length === 0) return { ok: true, hobbies: HOBBIES };

    return { ok: true, hobbies };
  } catch (error) {
    console.error('취미 목록 조회 실패', error);
    return { ok: false };
  }
}

export async function getBookmarkedHobbyIds(): Promise<number[]> {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id;
  if (!userId) return [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('bookmarks')
      .select('hobby_id')
      .eq('user_id', userId);

    if (error || !data) return [];

    return data.map((row) => row.hobby_id as number);
  } catch (error) {
    console.error('북마크 목록 조회 실패', error);
    return [];
  }
}

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';

import { authOptions } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';

const bookmarkSchema = z.object({
  hobbyId: z.number().int().min(1).max(18),
});

const UNIQUE_VIOLATION = '23505';

async function readHobbyId(request: Request) {
  const json = await request.json().catch(() => null);
  return bookmarkSchema.safeParse(json);
}

async function requireUserId() {
  const session = await getServerSession(authOptions);
  return session?.user?.id ?? null;
}

export async function POST(request: Request) {
  const userId = await requireUserId();

  if (!userId) {
    return NextResponse.json({ message: '다시 로그인해 주세요.' }, { status: 401 });
  }

  const parsed = await readHobbyId(request);
  if (!parsed.success) {
    return NextResponse.json({ message: '잠시 후 다시 시도해 주세요.' }, { status: 400 });
  }

  const supabase = await createClient();
  const { error } = await supabase.from('bookmarks').insert({
    user_id: userId,
    hobby_id: parsed.data.hobbyId,
  });

  if (error && error.code !== UNIQUE_VIOLATION) {
    console.error('북마크 저장 실패', error.message);
    return NextResponse.json({ message: '잠시 후 다시 시도해 주세요.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const userId = await requireUserId();

  if (!userId) {
    return NextResponse.json({ message: '다시 로그인해 주세요.' }, { status: 401 });
  }

  const parsed = await readHobbyId(request);
  if (!parsed.success) {
    return NextResponse.json({ message: '잠시 후 다시 시도해 주세요.' }, { status: 400 });
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('user_id', userId)
    .eq('hobby_id', parsed.data.hobbyId);

  if (error) {
    console.error('북마크 삭제 실패', error.message);
    return NextResponse.json({ message: '잠시 후 다시 시도해 주세요.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

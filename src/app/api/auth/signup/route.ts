import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

import { signupSchema } from '@/features/auth/schema';
import { createPureClient } from '@/lib/supabase/server';

const UNIQUE_VIOLATION = '23505';

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = signupSchema.safeParse({
    username: json?.username,
    password: json?.password,
    passwordConfirm: json?.password,
    agreed: json?.agreed,
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path[0];

    return NextResponse.json(
      {
        field: field === 'username' || field === 'password' || field === 'agreed' ? field : undefined,
        message: issue?.message ?? '가입 중 문제가 생겼어요. 다시 시도해 주세요.',
      },
      { status: 400 },
    );
  }

  const { username, password } = parsed.data;
  const supabase = await createPureClient();
  const { data: existing, error: lookupError } = await supabase
    .from('users')
    .select('id')
    .eq('username', username)
    .maybeSingle();

  if (lookupError) {
    console.error('회원가입 조회 실패', lookupError.message);
    return NextResponse.json(
      { message: '가입 중 문제가 생겼어요. 다시 시도해 주세요.' },
      { status: 500 },
    );
  }

  if (existing) {
    return NextResponse.json(
      { field: 'username', message: '이미 사용 중인 아이디예요.' },
      { status: 409 },
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const { error } = await supabase.from('users').insert({
    username,
    password_hash: passwordHash,
    agreed_terms_at: new Date().toISOString(),
  });

  if (error) {
    if (error.code === UNIQUE_VIOLATION) {
      return NextResponse.json(
        { field: 'username', message: '이미 사용 중인 아이디예요.' },
        { status: 409 },
      );
    }

    console.error('회원가입 저장 실패', error.message);
    return NextResponse.json(
      { message: '가입 중 문제가 생겼어요. 다시 시도해 주세요.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

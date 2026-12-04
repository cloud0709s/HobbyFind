'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { AuthField } from '@/features/auth/components/auth-field';
import { loginSchema, type LoginInput } from '@/features/auth/schema';

type LoginFormProps = {
  redirectTo: string;
};

const INVALID_CREDENTIALS = '아이디 또는 비밀번호가 올바르지 않습니다.';

export function LoginForm({ redirectTo }: LoginFormProps) {
  const router = useRouter();
  const [formError, setFormError] = useState('');
  const {
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const username = watch('username');
  const password = watch('password');
  const canSubmit = username.length > 0 && password.length > 0 && !isSubmitting;
  const signupHref =
    redirectTo === '/' ? '/signup' : `/signup?redirect=${encodeURIComponent(redirectTo)}`;

  const onSubmit = handleSubmit(async (values) => {
    setFormError('');
    const result = await signIn('credentials', {
      username: values.username,
      password: values.password,
      redirect: false,
    });

    if (result?.error) {
      setValue('password', '');
      setFormError(INVALID_CREDENTIALS);
      return;
    }

    router.push(redirectTo);
    router.refresh();
  });

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-16 w-full max-w-[400px] rounded-xl border border-line bg-surface p-8"
    >
      <h1 className="mb-6 border-b border-line pb-4 text-center text-base font-semibold text-ink">
        로그인
      </h1>
      <div className="space-y-4">
        <AuthField
          id="username"
          label="아이디"
          placeholder="아이디"
          autoComplete="username"
          value={username}
          error={errors.username?.message}
          onChange={(value) => setValue('username', value)}
        />
        <AuthField
          id="password"
          label="비밀번호"
          type="password"
          placeholder="비밀번호"
          autoComplete="current-password"
          value={password}
          onChange={(value) => setValue('password', value)}
        />
      </div>
      {formError ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {formError}
        </p>
      ) : null}
      <Button
        type="submit"
        className="mt-6 h-12 w-full bg-brand-500 text-white hover:bg-brand-600"
        disabled={!canSubmit}
      >
        로그인
      </Button>
      <p className="mt-6 text-center text-sm text-ink-secondary">
        아직 회원이 아니신가요?{' '}
        <Link href={signupHref} className="font-semibold text-ink underline">
          회원가입
        </Link>
      </p>
    </form>
  );
}

'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { AuthField } from '@/features/auth/components/auth-field';
import { signupSchema, type SignupInput } from '@/features/auth/schema';
import { cn } from '@/lib/utils';

type SignupFormProps = {
  redirectTo: string;
};

type SignupErrorResponse = {
  field?: 'username' | 'password' | 'agreed';
  message: string;
};

export function SignupForm({ redirectTo }: SignupFormProps) {
  const router = useRouter();
  const [formError, setFormError] = useState('');
  const {
    watch,
    setValue,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: '',
      password: '',
      passwordConfirm: '',
      agreed: false,
    },
  });

  const username = watch('username');
  const password = watch('password');
  const passwordConfirm = watch('passwordConfirm');
  const agreed = watch('agreed');
  const canSubmit =
    username.length > 0 &&
    password.length > 0 &&
    passwordConfirm.length > 0 &&
    agreed &&
    !isSubmitting;
  const loginHref =
    redirectTo === '/' ? '/login' : `/login?redirect=${encodeURIComponent(redirectTo)}`;

  const onSubmit = handleSubmit(async (values) => {
    setFormError('');

    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: values.username,
        password: values.password,
        agreed: values.agreed,
      }),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as SignupErrorResponse | null;
      setValue('password', '');
      setValue('passwordConfirm', '');

      if (body?.field) {
        setError(body.field, { message: body.message });
        return;
      }

      setFormError(body?.message ?? '가입 중 문제가 생겼어요. 다시 시도해 주세요.');
      return;
    }

    const result = await signIn('credentials', {
      username: values.username,
      password: values.password,
      redirect: false,
    });

    if (result?.error) {
      setValue('password', '');
      setValue('passwordConfirm', '');
      setFormError('가입 중 문제가 생겼어요. 다시 시도해 주세요.');
      return;
    }

    router.push('/');
    router.refresh();
  });

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto mt-16 w-full max-w-[400px] rounded-xl border border-line bg-surface p-8"
    >
      <h1 className="mb-6 border-b border-line pb-4 text-center text-base font-semibold text-ink">
        회원가입
      </h1>
      <div className="space-y-4">
        <AuthField
          id="username"
          label="아이디"
          placeholder="아이디"
          autoComplete="username"
          hint="영문 소문자·숫자 4~20자"
          value={username}
          error={errors.username?.message}
          onChange={(value) => setValue('username', value)}
        />
        <AuthField
          id="password"
          label="비밀번호"
          type="password"
          placeholder="비밀번호"
          autoComplete="new-password"
          hint="8자 이상"
          value={password}
          error={errors.password?.message}
          onChange={(value) => setValue('password', value)}
        />
        <AuthField
          id="passwordConfirm"
          label="비밀번호 확인"
          type="password"
          placeholder="비밀번호 확인"
          autoComplete="new-password"
          value={passwordConfirm}
          error={errors.passwordConfirm?.message}
          onChange={(value) => setValue('passwordConfirm', value)}
        />
      </div>
      <div className="mt-6">
        <div className="flex items-center gap-2">
          <Checkbox
            id="agreed"
            checked={agreed}
            onCheckedChange={(checked) =>
              setValue('agreed', checked === true, { shouldValidate: true })
            }
            aria-invalid={Boolean(errors.agreed)}
            className={cn(errors.agreed && 'border-danger')}
          />
          <label htmlFor="agreed" className="text-sm text-ink">
            약관에 동의합니다
          </label>
          <Link href="/terms" className="text-sm font-semibold text-ink underline">
            약관 보기
          </Link>
        </div>
        {errors.agreed ? <p className="mt-1 text-sm text-danger">{errors.agreed.message}</p> : null}
      </div>
      {formError ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {formError}
        </p>
      ) : null}
      <Button
        type="submit"
        className="mt-4 h-12 w-full bg-brand-500 text-white hover:bg-brand-600"
        disabled={!canSubmit}
      >
        가입하기
      </Button>
      <p className="mt-6 text-center text-sm text-ink-secondary">
        이미 회원이신가요?{' '}
        <Link href={loginHref} className="font-semibold text-ink underline">
          로그인
        </Link>
      </p>
    </form>
  );
}

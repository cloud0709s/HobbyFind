import { z } from 'zod';

export const usernameSchema = z
  .string()
  .regex(/^[a-z0-9]{4,20}$/, '아이디는 영문 소문자·숫자 4~20자로 입력해 주세요.');

export const loginSchema = z.object({
  username: usernameSchema,
  password: z.string().min(1),
});

export const signupSchema = z
  .object({
    username: usernameSchema,
    password: z.string().min(8, '비밀번호는 8자 이상으로 입력해 주세요.'),
    passwordConfirm: z.string(),
    agreed: z.boolean(),
  })
  .refine((value) => value.password === value.passwordConfirm, {
    path: ['passwordConfirm'],
    message: '비밀번호가 일치하지 않아요.',
  })
  .refine((value) => value.agreed, {
    path: ['agreed'],
    message: '약관에 동의해 주세요.',
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;

export function getSafeRedirect(value: string | null | undefined) {
  if (!value) return '/';
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return '/';
  return value;
}

import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

import { loginSchema } from '@/features/auth/schema';
import { createPureClient } from '@/lib/supabase/server';

const INVALID_PASSWORD_HASH = '$2b$10$1ncOYTWdwcERrYPDnYW6m.1kW5C5gBoVbOgFWs9MI0khaRAFx2o0y';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: '아이디', type: 'text' },
        password: { label: '비밀번호', type: 'password' },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const supabase = await createPureClient();
        const { data, error } = await supabase
          .from('users')
          .select('id, username, password_hash')
          .eq('username', parsed.data.username)
          .maybeSingle();

        if (error || !data) {
          await bcrypt.compare(parsed.data.password, INVALID_PASSWORD_HASH);
          return null;
        }

        const passwordMatches = await bcrypt.compare(parsed.data.password, data.password_hash);
        if (!passwordMatches) return null;

        return {
          id: data.id,
          name: data.username,
        };
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  useSecureCookies: process.env.NEXTAUTH_URL?.startsWith('https://'),
  cookies: {
    sessionToken: {
      name:
        process.env.NEXTAUTH_URL?.startsWith('https://')
          ? '__Secure-next-auth.session-token'
          : 'next-auth.session-token',
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NEXTAUTH_URL?.startsWith('https://'),
      },
    },
  },
  callbacks: {
    async session({ session, token }) {
      session.user.id = token.sub as string;
      session.user.name = token.name;
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
        token.name = user.name;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

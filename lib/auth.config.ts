import type { NextAuthConfig } from 'next-auth';
import type { UserRole } from '@/generated/prisma/client';

const devMode = process.env.AUTH_DEV_MODE === 'true';

/**
 * Edge-safe Auth.js config for middleware (no Prisma).
 * @see https://authjs.dev/getting-started/adapters#edge-compatibility
 */
export const authConfig = {
  pages: { signIn: '/login' },
  session: {
    // JWT required for Edge middleware; Credentials provider also requires JWT.
    strategy: 'jwt',
    maxAge: 8 * 60 * 60,
  },
  providers: [], // Defined in lib/auth.ts (Node runtime only)
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) {
        token.sub = user.id;
        token.role = (user as { role?: UserRole }).role ?? 'employee';
        token.departmentName =
          (user as { departmentName?: string | null }).departmentName ?? null;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token?.sub) {
        session.user.id = token.sub;
        session.user.role = (token.role as UserRole) ?? 'employee';
        session.user.departmentName =
          (token.departmentName as string | null) ?? null;
      }
      return session;
    },
  },
  trustHost: true,
  debug: devMode,
} satisfies NextAuthConfig;

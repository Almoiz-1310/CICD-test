import NextAuth from 'next-auth';
import Okta from 'next-auth/providers/okta';
import Credentials from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import type { UserRole } from '@/generated/prisma/client';
import { prisma } from '@/lib/db';
import { authConfig } from '@/lib/auth.config';

const devMode = process.env.AUTH_DEV_MODE === 'true';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  // Adapter only needed for Okta OAuth user persistence (not dev credentials).
  adapter: devMode ? undefined : PrismaAdapter(prisma),
  providers: [
    ...(process.env.AUTH_OKTA_ID &&
    process.env.AUTH_OKTA_SECRET &&
    process.env.AUTH_OKTA_ISSUER
      ? [
          Okta({
            clientId: process.env.AUTH_OKTA_ID,
            clientSecret: process.env.AUTH_OKTA_SECRET,
            issuer: process.env.AUTH_OKTA_ISSUER,
          }),
        ]
      : []),
    ...(devMode
      ? [
          Credentials({
            name: 'Dev Login',
            credentials: {
              email: { label: 'Email', type: 'email' },
            },
            async authorize(credentials) {
              const email = credentials?.email as string;
              if (!email) return null;
              const user = await prisma.user.findUnique({
                where: { email },
                include: { department: true },
              });
              if (!user || !user.isActive) return null;
              await prisma.user.update({
                where: { id: user.id },
                data: { lastLoginAt: new Date() },
              });
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                departmentName: user.department?.name ?? null,
              };
            },
          }),
        ]
      : []),
  ],
  events: {
    async signIn({ user, account, isNewUser }) {
      if (!user.id) return;
      if (isNewUser && account?.provider === 'okta') {
        await prisma.user.update({
          where: { id: user.id },
          data: { role: 'employee', lastLoginAt: new Date() },
        });
      } else if (account?.provider !== 'credentials') {
        await prisma.user
          .update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
          })
          .catch(() => undefined);
      }
      await prisma.auditLog.create({
        data: {
          actorId: user.id,
          eventType: 'user.login',
          entityType: 'user',
          entityId: user.id,
          metadata: { provider: account?.provider, isNewUser },
        },
      });
    },
    async signOut(message) {
      const userId =
        'token' in message && message.token?.sub
          ? message.token.sub
          : 'session' in message && message.session?.userId
            ? message.session.userId
            : null;
      if (userId) {
        await prisma.auditLog.create({
          data: {
            actorId: userId,
            eventType: 'user.logout',
            entityType: 'user',
            entityId: userId,
          },
        });
      }
    },
  },
});

export async function requireSession() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error('UNAUTHORIZED');
  }
  return session;
}

export async function requireRole(allowed: UserRole[]) {
  const session = await requireSession();
  const role = session.user.role as UserRole;
  if (!allowed.includes(role)) {
    throw new Error('FORBIDDEN');
  }
  return session;
}

export function hasRole(role: UserRole, allowed: UserRole[]) {
  return allowed.includes(role);
}

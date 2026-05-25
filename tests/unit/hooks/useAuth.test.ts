/**
 * useAuth.test.ts
 *
 * The Fulcrum COE portal does not expose a `useAuth` React hook — auth lives in
 * server helpers (`lib/auth.ts` → requireSession, requireRole, hasRole) and the
 * Auth.js session is read on the server. These tests cover the equivalent
 * authorization API the rest of the app relies on for role-gating.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/db', () => ({
  prisma: {
    user: { findUnique: vi.fn(), update: vi.fn() },
    auditLog: { create: vi.fn() },
  },
}));

vi.mock('next-auth', () => {
  const factory = () => ({
    handlers: {},
    auth: vi.fn(),
    signIn: vi.fn(),
    signOut: vi.fn(),
  });
  return { default: factory };
});

vi.mock('@auth/prisma-adapter', () => ({
  PrismaAdapter: vi.fn(() => ({})),
}));

vi.mock('next-auth/providers/okta', () => ({ default: vi.fn() }));
vi.mock('next-auth/providers/credentials', () => ({ default: vi.fn() }));

import { auth, hasRole, requireRole, requireSession } from '@/lib/auth';

const mockedAuth = auth as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedAuth.mockReset();
});

describe('hasRole (server helper)', () => {
  it('grants access when role is allowed', () => {
    expect(hasRole('coe_admin', ['coe_admin'])).toBe(true);
    expect(hasRole('reviewer', ['reviewer', 'coe_admin'])).toBe(true);
  });

  it('denies access when role is not allowed', () => {
    expect(hasRole('employee', ['reviewer'])).toBe(false);
    expect(hasRole('read_only', ['coe_admin'])).toBe(false);
  });
});

describe('requireSession', () => {
  it('returns the session when authenticated', async () => {
    mockedAuth.mockResolvedValue({
      user: { id: 'u-1', role: 'employee', email: 'a@b.c' },
    });
    const session = await requireSession();
    expect(session.user.id).toBe('u-1');
  });

  it('throws UNAUTHORIZED when no session', async () => {
    mockedAuth.mockResolvedValue(null);
    await expect(requireSession()).rejects.toThrow('UNAUTHORIZED');
  });

  it('throws UNAUTHORIZED when session has no user.id', async () => {
    mockedAuth.mockResolvedValue({ user: { role: 'employee' } });
    await expect(requireSession()).rejects.toThrow('UNAUTHORIZED');
  });
});

describe('requireRole', () => {
  it('returns the session when the user has an allowed role', async () => {
    mockedAuth.mockResolvedValue({
      user: { id: 'u-1', role: 'reviewer' },
    });
    const session = await requireRole(['reviewer', 'coe_admin']);
    expect(session.user.role).toBe('reviewer');
  });

  it('throws FORBIDDEN when the user role is not allowed', async () => {
    mockedAuth.mockResolvedValue({
      user: { id: 'u-1', role: 'employee' },
    });
    await expect(requireRole(['coe_admin'])).rejects.toThrow('FORBIDDEN');
  });

  it('throws UNAUTHORIZED when there is no session', async () => {
    mockedAuth.mockResolvedValue(null);
    await expect(requireRole(['reviewer'])).rejects.toThrow('UNAUTHORIZED');
  });
});

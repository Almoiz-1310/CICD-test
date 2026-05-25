import type { UserRole } from '@/generated/prisma/client';

export function hasRole(
  role: UserRole | undefined,
  allowed: UserRole[]
): boolean {
  return role != null && allowed.includes(role);
}

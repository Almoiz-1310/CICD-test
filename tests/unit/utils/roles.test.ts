import { describe, expect, it } from 'vitest';
import { hasRole } from '@/lib/roles';

describe('hasRole', () => {
  it('returns false for undefined role', () => {
    expect(hasRole(undefined, ['employee'])).toBe(false);
  });

  it('returns true when role is in allowed list', () => {
    expect(hasRole('employee', ['employee', 'reviewer'])).toBe(true);
    expect(hasRole('coe_admin', ['coe_admin'])).toBe(true);
  });

  it('returns false when role is not in allowed list', () => {
    expect(hasRole('employee', ['reviewer', 'coe_admin'])).toBe(false);
    expect(hasRole('read_only', ['coe_admin'])).toBe(false);
  });

  it('returns false for empty allowed list', () => {
    expect(hasRole('coe_admin', [])).toBe(false);
  });
});

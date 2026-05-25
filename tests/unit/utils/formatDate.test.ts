import { describe, expect, it } from 'vitest';
import { formatDate } from '@/lib/format';

describe('formatDate', () => {
  it('returns em-dash placeholder for null input', () => {
    expect(formatDate(null)).toBe('—');
  });

  it('returns em-dash placeholder for empty string (falsy guard)', () => {
    expect(formatDate('')).toBe('—');
  });

  it('formats a valid ISO date as Mon Day, Year (en-US locale)', () => {
    const out = formatDate('2025-05-22T10:00:00.000Z');
    expect(out).toMatch(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
    expect(out).toContain('2025');
    expect(out).toMatch(/May/);
  });

  it('formats date-only ISO strings consistently', () => {
    const out = formatDate('2025-01-05');
    expect(out).toMatch(/Jan|Jan\./);
    expect(out).toContain('2025');
  });

  it('handles timezone-suffixed ISO strings without throwing', () => {
    expect(() => formatDate('2025-12-31T23:59:59-05:00')).not.toThrow();
  });
});

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '@/components/portal/StatusBadge';
import {
  ASSET_STATUSES,
  STATUS_BADGE,
  STATUS_LABELS,
} from '@/lib/asset-status';

describe('StatusBadge', () => {
  it.each(ASSET_STATUSES)(
    'renders human label and badge class for %s',
    (status) => {
      const { container } = render(<StatusBadge status={status} />);
      const span = container.querySelector('span');
      expect(span).not.toBeNull();
      expect(span!).toHaveTextContent(STATUS_LABELS[status]);
      for (const cls of STATUS_BADGE[status].split(/\s+/)) {
        expect(span!.className).toContain(cls);
      }
    }
  );

  it('uses pill / inline-flex utility classes for visual consistency', () => {
    render(<StatusBadge status="approved" />);
    const span = screen.getByText(STATUS_LABELS.approved);
    expect(span.className).toContain('rounded-full');
    expect(span.className).toContain('inline-flex');
  });
});

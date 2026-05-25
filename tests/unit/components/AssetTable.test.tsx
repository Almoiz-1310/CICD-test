import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { AssetTable } from '@/components/portal/AssetTable';
import type { AssetStatus, AssetType } from '@/generated/prisma/client';

function makeRow(
  overrides: Partial<Parameters<typeof AssetTable>[0]['rows'][number]> = {}
) {
  return {
    id: 'a-1',
    name: 'Invoice Reconciler',
    type: 'n8n_workflow' as AssetType,
    status: 'approved' as AssetStatus,
    owner: { name: 'Gabe S', email: 'gabe.s@fulcrum.test' },
    department: { name: 'Finance' },
    updatedAt: new Date('2025-05-22T10:00:00Z'),
    ...overrides,
  };
}

describe('AssetTable', () => {
  it('renders an empty-state row when rows is empty', () => {
    render(<AssetTable rows={[]} />);
    expect(
      screen.getByText(/no assets match this filter/i)
    ).toBeInTheDocument();
  });

  it('renders one row per asset with name, owner email, and human type label', () => {
    render(
      <AssetTable
        rows={[
          makeRow(),
          makeRow({
            id: 'a-2',
            name: 'Slack Digest',
            owner: { name: 'Riley R', email: 'reviewer@fulcrum.test' },
          }),
        ]}
      />
    );
    expect(screen.getByText('Invoice Reconciler')).toBeInTheDocument();
    expect(screen.getByText('Slack Digest')).toBeInTheDocument();
    expect(screen.getAllByText('n8n workflow').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'gabe.s@fulcrum.test' })
    ).toHaveAttribute('href', 'mailto:gabe.s@fulcrum.test');
    expect(
      screen.getByRole('link', { name: 'reviewer@fulcrum.test' })
    ).toHaveAttribute('href', 'mailto:reviewer@fulcrum.test');
  });

  it('linkifies the asset name to /catalog/[id]', () => {
    render(<AssetTable rows={[makeRow()]} />);
    expect(
      screen.getByRole('link', { name: 'Invoice Reconciler' })
    ).toHaveAttribute('href', '/catalog/a-1');
  });

  it('shows the (retroactive) marker when isRetroactiveRegistration is true', () => {
    render(
      <AssetTable rows={[makeRow({ isRetroactiveRegistration: true })]} />
    );
    expect(screen.getByText(/\(retroactive\)/i)).toBeInTheDocument();
  });

  it('hides the Tool column by default and shows it when showTool is true', () => {
    const { rerender } = render(<AssetTable rows={[makeRow()]} />);
    expect(screen.queryByRole('columnheader', { name: /tool/i })).toBeNull();

    rerender(<AssetTable rows={[makeRow({ toolUsed: 'Claude' })]} showTool />);
    expect(
      screen.getByRole('columnheader', { name: /tool/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Claude')).toBeInTheDocument();
  });

  it('renders a — placeholder when toolUsed is missing and showTool is true', () => {
    render(<AssetTable rows={[makeRow({ toolUsed: null })]} showTool />);
    const row = screen
      .getByRole('link', { name: 'Invoice Reconciler' })
      .closest('tr')!;
    const cells = within(row).getAllByRole('cell');
    expect(cells[2]).toHaveTextContent('—');
  });
});

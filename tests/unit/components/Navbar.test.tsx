/**
 * Navbar.test.tsx
 *
 * The portal's "navbar" is the <PortalShell /> AppBar — it owns the global
 * navigation tabs that are conditionally shown by role. These tests verify the
 * role-gated tabs the rest of the product depends on.
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ push: pushMock, replace: vi.fn(), refresh: vi.fn() }),
}));

import { PortalShell } from '@/components/portal/PortalShell';

const baseProps = {
  children: <div data-testid="content">page content</div>,
};

describe('PortalShell (Navbar)', () => {
  it('shows the always-visible employee tabs', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'Gabe', role: 'employee' }} />
    );
    for (const label of [
      'Dashboard',
      'Catalog',
      'Build',
      'Training',
      'Governance',
    ]) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
  });

  it('hides Review / Measurement / Admin from employees', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'Gabe', role: 'employee' }} />
    );
    expect(screen.queryByRole('link', { name: 'Review' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Measurement' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Admin' })).toBeNull();
  });

  it('shows Review and Measurement to reviewers (no Admin)', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'R', role: 'reviewer' }} />
    );
    expect(screen.getByRole('link', { name: 'Review' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Measurement' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Admin' })).toBeNull();
  });

  it('shows Review, Measurement, and Admin to coe_admin', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'A', role: 'coe_admin' }} />
    );
    expect(screen.getByRole('link', { name: 'Review' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Measurement' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Admin' })).toBeInTheDocument();
  });

  it('renders the enablement link when enablementUrl is provided', () => {
    render(
      <PortalShell
        {...baseProps}
        user={{ name: 'A', role: 'coe_admin' }}
        enablementUrl="https://enablement.example.com"
      />
    );
    const link = screen.getByRole('link', { name: /enablement/i });
    expect(link).toHaveAttribute('href', 'https://enablement.example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('omits the enablement link when no url is provided', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'A', role: 'coe_admin' }} />
    );
    expect(screen.queryByRole('link', { name: /enablement/i })).toBeNull();
  });

  it('renders the page children inside the shell', () => {
    render(
      <PortalShell {...baseProps} user={{ name: 'G', role: 'employee' }} />
    );
    expect(screen.getByTestId('content')).toBeInTheDocument();
  });
});

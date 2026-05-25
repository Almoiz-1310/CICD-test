/**
 * Button.test.tsx
 *
 * The portal does not have a custom <Button /> component — buttons are MUI
 * primitives composed inside higher-level components. The two most important
 * project-specific buttons are:
 *   - <LoginOktaButton />   primary auth entry, calls signIn('okta', ...)
 *   - <LoginDevForm />      dev credentials login (employee / reviewer / admin)
 *
 * These tests pin behaviour for those click handlers.
 */
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const signInMock = vi.fn();
vi.mock('next-auth/react', () => ({
  signIn: (...args: unknown[]) => signInMock(...args),
}));

import {
  LoginCard,
  LoginDevForm,
  LoginOktaButton,
} from '@/components/login/LoginForm';

describe('LoginOktaButton', () => {
  it('renders with the expected label', () => {
    render(<LoginOktaButton />);
    expect(
      screen.getByRole('button', { name: /continue with okta/i })
    ).toBeInTheDocument();
  });

  it('calls signIn("okta", { callbackUrl: "/dashboard" }) on click', async () => {
    const user = userEvent.setup();
    render(<LoginOktaButton />);
    await user.click(
      screen.getByRole('button', { name: /continue with okta/i })
    );
    expect(signInMock).toHaveBeenCalledTimes(1);
    expect(signInMock).toHaveBeenCalledWith('okta', {
      callbackUrl: '/dashboard',
    });
  });
});

describe('LoginDevForm', () => {
  it('defaults to the employee dev user', () => {
    render(<LoginDevForm />);
    expect(screen.getByRole('combobox')).toHaveTextContent('Gabe (employee)');
  });

  it('submits credentials sign-in with the selected email', async () => {
    const user = userEvent.setup();
    render(<LoginDevForm />);
    await user.click(screen.getByRole('button', { name: /dev sign in/i }));
    expect(signInMock).toHaveBeenCalledWith('credentials', {
      email: 'gabe.s@fulcrum.test',
      callbackUrl: '/dashboard',
    });
  });
});

describe('LoginCard composition', () => {
  it('shows the Okta button only when oktaConfigured is true', () => {
    const { rerender } = render(
      <LoginCard oktaConfigured={false} devMode={false} />
    );
    expect(
      screen.queryByRole('button', { name: /continue with okta/i })
    ).toBeNull();

    rerender(<LoginCard oktaConfigured={true} devMode={false} />);
    expect(
      screen.getByRole('button', { name: /continue with okta/i })
    ).toBeInTheDocument();
  });

  it('shows the dev form only when devMode is true', () => {
    render(<LoginCard oktaConfigured={false} devMode={true} />);
    expect(screen.getByText(/development login/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /dev sign in/i })
    ).toBeInTheDocument();
  });
});

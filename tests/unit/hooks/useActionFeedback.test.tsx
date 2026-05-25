import { describe, expect, it, vi } from 'vitest';
import { act, render, renderHook, screen } from '@testing-library/react';
import {
  ActionFeedbackProvider,
  useActionFeedback,
} from '@/components/portal/ActionFeedback';

describe('useActionFeedback', () => {
  it('throws a clear error when used outside the provider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useActionFeedback())).toThrow(
      'useActionFeedback must be used within ActionFeedbackProvider'
    );
    errorSpy.mockRestore();
  });

  it('renders no message by default', () => {
    render(
      <ActionFeedbackProvider>
        <div>child</div>
      </ActionFeedbackProvider>
    );
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('shows a message when showMessage is called and clears after 4s', () => {
    vi.useFakeTimers();
    try {
      const { result } = renderHook(() => useActionFeedback(), {
        wrapper: ({ children }) => (
          <ActionFeedbackProvider>{children}</ActionFeedbackProvider>
        ),
      });

      act(() => result.current.showMessage('Saved!'));
      expect(screen.getByRole('status')).toHaveTextContent('Saved!');

      act(() => {
        vi.advanceTimersByTime(4000);
      });

      expect(screen.queryByRole('status')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it('replaces an existing message when called again before timeout', () => {
    vi.useFakeTimers();
    try {
      const { result } = renderHook(() => useActionFeedback(), {
        wrapper: ({ children }) => (
          <ActionFeedbackProvider>{children}</ActionFeedbackProvider>
        ),
      });

      act(() => result.current.showMessage('first'));
      act(() => result.current.showMessage('second'));

      expect(screen.getByRole('status')).toHaveTextContent('second');
    } finally {
      vi.useRealTimers();
    }
  });
});

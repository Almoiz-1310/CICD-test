'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

type ActionFeedbackContextValue = {
  showMessage: (message: string) => void;
};

const ActionFeedbackContext = createContext<ActionFeedbackContextValue | null>(
  null
);

export function ActionFeedbackProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const showMessage = useCallback((next: string) => {
    setMessage(next);
    window.setTimeout(() => setMessage(null), 4000);
  }, []);

  return (
    <ActionFeedbackContext.Provider value={{ showMessage }}>
      {children}
      {message ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-sm rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground shadow-lg"
        >
          {message}
        </div>
      ) : null}
    </ActionFeedbackContext.Provider>
  );
}

export function useActionFeedback() {
  const context = useContext(ActionFeedbackContext);
  if (!context) {
    throw new Error(
      'useActionFeedback must be used within ActionFeedbackProvider'
    );
  }
  return context;
}

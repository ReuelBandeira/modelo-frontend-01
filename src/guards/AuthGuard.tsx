import { FeedbackError } from '@/components/Feedback/Error';
import { useAuthStore } from '@/store/auth';
import { debounce } from '@/utils/debounce';
import { useCallback, useEffect } from 'react';

export type AuthGuard2Props = {
  children: React.ReactNode;
  role: string;
};

export function AuthGuard({ children, role }: AuthGuard2Props) {
  const { hasRole, isAuthenticated, keycloakInstance, isInitialized } = useAuthStore();

  const handleAuth = useCallback(() => {
    if (!isAuthenticated || !keycloakInstance) return;

    if (!keycloakInstance.authenticated) return keycloakInstance.login();
  }, [isAuthenticated, keycloakInstance]);

  useEffect(() => {
    const { cancel, debouncedFunc } = debounce(handleAuth, 0);
    debouncedFunc();

    return () => cancel();
  }, [handleAuth, isInitialized, keycloakInstance]);

  if (!keycloakInstance || !isInitialized || !isAuthenticated) {
    return <div />;
  }

  return (
    <>
      {keycloakInstance.authenticated && hasRole(role) ? (
        children
      ) : (
        <FeedbackError
          title="common.feedbacks.notAllowed.title"
          message="common.feedbacks.notAllowed.message"
        />
      )}
    </>
  );
}

import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, vi, beforeEach } from 'vitest';
import { AuthGuard } from './AuthGuard';
import { useAuthStore } from '@/store/auth';

vi.mock('@/components/Feedback/Error', () => ({
  FeedbackError: ({ title, message }: any) => (
    <div>
      <h1>{title}</h1>
      <p>{message}</p>
    </div>
  ),
}));

vi.mock('@/store/auth', () => ({
  useAuthStore: vi.fn(),
}));

describe('AuthGuard', () => {
  const baseMock = {
    hasRole: vi.fn(),
    isAuthenticated: true,
    isInitialized: true,
    keycloakInstance: {
      authenticated: true,
      login: vi.fn(),
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve renderizar o conteúdo se usuário estiver autenticado e tiver o papel', () => {
    (useAuthStore as any).mockReturnValue({
      ...baseMock,
      hasRole: () => true,
    });

    render(
      <AuthGuard role="admin">
        <div>Conteúdo protegido</div>
      </AuthGuard>
    );

    expect(screen.getByText('Conteúdo protegido')).toBeInTheDocument();
  });

  it('deve mostrar FeedbackError se usuário não tiver o papel', () => {
    (useAuthStore as any).mockReturnValue({
      ...baseMock,
      hasRole: () => false,
    });

    render(
      <AuthGuard role="admin">
        <div>Conteúdo protegido</div>
      </AuthGuard>
    );

    expect(screen.getByText('common.feedbacks.notAllowed.title')).toBeInTheDocument();
    expect(screen.getByText('common.feedbacks.notAllowed.message')).toBeInTheDocument();
  });

  it('deve renderizar <div /> se não estiver autenticado ou não inicializado', () => {
    (useAuthStore as any).mockReturnValue({
      ...baseMock,
      isAuthenticated: false,
    });

    const { container } = render(
      <AuthGuard role="admin">
        <div>Conteúdo protegido</div>
      </AuthGuard>
    );

    expect(container.innerHTML).toBe('<div></div>');
  });

  it('deve chamar keycloak.login se não estiver autenticado no keycloak', async () => {
    const loginMock = vi.fn();

    (useAuthStore as any).mockReturnValue({
      ...baseMock,
      keycloakInstance: {
        authenticated: false,
        login: loginMock,
      },
    });

    render(
      <AuthGuard role="admin">
        <div>Protegido</div>
      </AuthGuard>
    );

    // Aguarde o debounce + useEffect
    await waitFor(() => {
      expect(loginMock).toHaveBeenCalled();
    });
  });
});

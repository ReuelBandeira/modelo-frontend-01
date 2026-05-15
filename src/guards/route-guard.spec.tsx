import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, vi, beforeEach } from 'vitest';
import { RouteGuard } from './RouteGuard'; // troque para o caminho correto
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

describe('RouteGuard', () => {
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
      <RouteGuard role="admin">
        <div>Conteúdo protegido</div>
      </RouteGuard>
    );

    expect(screen.getByText('Conteúdo protegido')).toBeInTheDocument();
  });

  it('deve mostrar FeedbackError se usuário não tiver o papel', () => {
    (useAuthStore as any).mockReturnValue({
      ...baseMock,
      hasRole: () => false,
    });

    render(
      <RouteGuard role="admin">
        <div>Conteúdo protegido</div>
      </RouteGuard>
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
      <RouteGuard role="admin">
        <div>Conteúdo protegido</div>
      </RouteGuard>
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
      <RouteGuard role="admin">
        <div>Protegido</div>
      </RouteGuard>
    );

    await waitFor(() => {
      expect(loginMock).toHaveBeenCalled();
    });
  });
});

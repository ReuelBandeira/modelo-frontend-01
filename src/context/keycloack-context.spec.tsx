import { render, screen, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

import KeycloakProvider from './KeycloakContext';
import { useAuthStore } from '@/store/auth';

type MockedKeycloakModule = {
  default: Mock;
  __mocks: {
    mockKeycloakInit: Mock;
    mockKeycloakUpdateToken: Mock;
    mockKeycloakLoadUserInfo: Mock;
    mockKeycloakLogin: Mock;
  };
};

vi.mock('keycloak-js', async () => {
  const mockInit = vi.fn();
  const mockUpdateToken = vi.fn();
  const mockLoadUserInfo = vi.fn();
  const mockLogin = vi.fn();
  return {
    default: vi.fn(() => ({
      init: mockInit,
      updateToken: mockUpdateToken,
      loadUserInfo: mockLoadUserInfo,
      login: mockLogin,
      onAuthLogout: null,
      authenticated: false,
      didInitialize: false,
    })),
    __mocks: {
      mockKeycloakInit: mockInit,
      mockKeycloakUpdateToken: mockUpdateToken,
      mockKeycloakLoadUserInfo: mockLoadUserInfo,
      mockKeycloakLogin: mockLogin,
    },
  };
});

const { __mocks: keycloakMocks } = (await vi.importMock('keycloak-js')) as MockedKeycloakModule;

const mockSetUser = vi.fn();
const mockSetIsAuthenticated = vi.fn();
const mockSetIsInitialized = vi.fn();
const mockSetKeycloakInstance = vi.fn();
vi.mock('@/store/auth');

const mockAddRequestInterceptor = vi.fn();
const mockAddResponseInterceptor = vi.fn();
vi.mock('@/hooks/useAxios', () => ({
  useAxios: () => ({
    addRequestInterceptor: mockAddRequestInterceptor,
    addResponseInterceptor: mockAddResponseInterceptor,
  }),
}));

vi.mock('@/utils/debounce', () => ({
  debounce: (fn: () => void) => ({
    debouncedFunc: fn,
    cancel: vi.fn(),
  }),
}));

describe('KeycloakProvider', () => {
  const createMockAuthState = (initialState = {}) => ({
    user: null,
    isAuthenticated: false,
    isInitialized: false,
    keycloakInstance: null,
    setUser: mockSetUser,
    setIsAuthenticated: mockSetIsAuthenticated,
    setIsInitialized: mockSetIsInitialized,
    setKeycloakInstance: mockSetKeycloakInstance,
    clearUser: vi.fn(),
    hasRole: vi.fn(),
    ...initialState,
  });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuthStore).mockReturnValue(createMockAuthState());
  });

  it('deve inicializar o keycloak com sucesso, autenticar e configurar interceptors', async () => {
    const mockUser = { name: 'Elian Batista', email: 'elian@example.com' };
    keycloakMocks.mockKeycloakInit.mockResolvedValue(true);
    keycloakMocks.mockKeycloakLoadUserInfo.mockResolvedValue(mockUser);
    render(
      <KeycloakProvider>
        <div>Conteúdo Filho</div>
      </KeycloakProvider>
    );
    await act(async () => {});
    expect(keycloakMocks.mockKeycloakInit).toHaveBeenCalled();
    expect(mockSetIsAuthenticated).toHaveBeenCalledWith(true);
    expect(keycloakMocks.mockKeycloakLoadUserInfo).toHaveBeenCalled();
    expect(mockSetUser).toHaveBeenCalledWith(mockUser);
    expect(screen.getByText('Conteúdo Filho')).toBeInTheDocument();
  });

  it('deve chamar keycloak.login se a inicialização retornar false', async () => {
    keycloakMocks.mockKeycloakInit.mockResolvedValue(false);
    render(
      <KeycloakProvider>
        <div>Conteúdo Filho</div>
      </KeycloakProvider>
    );
    await act(async () => {});
    expect(keycloakMocks.mockKeycloakLogin).toHaveBeenCalled();
  });

  it('deve tentar atualizar o token periodicamente se estiver autenticado', async () => {
    vi.useFakeTimers();

    try {
      vi.mocked(useAuthStore).mockReturnValue(createMockAuthState({ isAuthenticated: true }));
      keycloakMocks.mockKeycloakInit.mockResolvedValue(true);
      keycloakMocks.mockKeycloakUpdateToken.mockResolvedValue(true);

      render(
        <KeycloakProvider>
          <div>Conteúdo Filho</div>
        </KeycloakProvider>
      );

      await act(async () => {
        await Promise.resolve();
      });

      await act(async () => {
        await vi.advanceTimersByTimeAsync(10000);
      });

      expect(keycloakMocks.mockKeycloakUpdateToken).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from './auth';
import type { UserInfo } from './auth';
import Keycloak from 'keycloak-js';

describe('useAuthStore', () => {
  const mockUser: UserInfo = {
    sub: '1',
    name: 'Usuário Teste',
    preferred_username: 'usuario.teste',
    given_name: 'Usuário',
    family_name: 'Teste',
    email: 'teste@email.com',
    email_verified: true,
    realm_access: { roles: ['admin'] },
    resource_access: {
      'multi-nexus': {
        roles: ['reader', 'editor'],
      },
    },
  };

  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      isAuthenticated: false,
      isInitialized: false,
      keycloakInstance: null,
    });
  });

  it('deve setar e limpar o usuário corretamente', () => {
    useAuthStore.getState().setUser(mockUser);
    expect(useAuthStore.getState().user).toEqual(mockUser);

    useAuthStore.getState().clearUser();
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('deve definir corretamente o status de autenticação', () => {
    useAuthStore.getState().setIsAuthenticated(true);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);

    useAuthStore.getState().setIsAuthenticated(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
  });

  it('deve definir corretamente o status de inicialização', () => {
    useAuthStore.getState().setIsInitialized(true);
    expect(useAuthStore.getState().isInitialized).toBe(true);
  });

  it('deve setar a instância do Keycloak corretamente', () => {
    const keycloakInstance = new Keycloak({
      url: 'https://mock-keycloak',
      realm: 'mock-realm',
      clientId: 'mock-client',
    });

    useAuthStore.getState().setKeycloakInstance(keycloakInstance);
    expect(useAuthStore.getState().keycloakInstance).toBe(keycloakInstance);
  });

  it('deve retornar true se o usuário tiver a role especificada', () => {
    useAuthStore.getState().setUser(mockUser);
    expect(useAuthStore.getState().hasRole('editor')).toBe(true);
    expect(useAuthStore.getState().hasRole('admin')).toBe(false); // admin está em realm_access, não multi-nexus
  });

  it('deve retornar false se o usuário não tiver a role especificada', () => {
    useAuthStore.getState().setUser(mockUser);
    expect(useAuthStore.getState().hasRole('desconhecida')).toBe(false);
  });

  it('deve retornar false se não houver usuário ou roles', () => {
    useAuthStore.getState().clearUser();
    expect(useAuthStore.getState().hasRole('editor')).toBe(false);
  });
});

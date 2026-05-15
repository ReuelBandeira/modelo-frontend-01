import Keycloak from 'keycloak-js';
import { create } from 'zustand';

export interface UserInfo {
  sub: string;
  name: string;
  preferred_username: string;
  given_name: string;
  family_name: string;
  email: string;
  email_verified: boolean;
  realm_access: {
    roles: string[];
  };
  resource_access?: {
    'multi-nexus'?: {
      roles: string[];
    };
  };
}

interface AuthState {
  user: UserInfo | null;
  setUser: (user: UserInfo | null) => void;
  isInitialized: boolean;
  setIsInitialized: (status: boolean) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (status: boolean) => void;
  keycloakInstance: Keycloak | null;
  setKeycloakInstance: (instance: Keycloak) => void;
  clearUser: () => void;
  hasRole: (role: string) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  setUser: (user) => set(() => ({ user })),
  isAuthenticated: false,
  setIsAuthenticated: (status) => set(() => ({ isAuthenticated: status })),
  isInitialized: false,
  setIsInitialized: (status) => set(() => ({ isInitialized: status })),
  keycloakInstance: null,
  setKeycloakInstance: (instance: Keycloak) =>
    set(() => ({ keycloakInstance: instance })),
  clearUser: () => set(() => ({ user: null })),
  hasRole: (role) => {
    const { user } = get();
    const roles = user?.resource_access?.['multi-nexus']?.roles ?? [];
    return !roles ? false : roles?.includes(role);
  },
}));

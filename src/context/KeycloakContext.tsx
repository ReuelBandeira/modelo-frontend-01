import { useAxios } from '@/hooks/useAxios';
import { api, apiSilent, apiWorkflow } from '@/lib/axios';
import { useAuthStore, UserInfo } from '@/store/auth';
import { debounce } from '@/utils/debounce';
import Keycloak from 'keycloak-js';
import { memo, ReactNode, useCallback, useEffect } from 'react';

const keycloakConfig = {
  url: process.env.KC_AUTH_URL || '',
  realm: process.env.KC_REALM || '',
  clientId: process.env.KC_CLIEND_ID || '',
};

const keycloak = new Keycloak(keycloakConfig);

interface KeycloakProviderProps {
  children: ReactNode;
}

const MemoizedChildren = memo(({ children }: { children: ReactNode }) => {
  return <>{children}</>;
});

export default function KeycloakProvider({ children }: KeycloakProviderProps) {
  const { setUser, setIsAuthenticated, setIsInitialized, setKeycloakInstance, isAuthenticated } =
    useAuthStore();
  const { addRequestInterceptor, addResponseInterceptor } = useAxios();

  const refreshToken = useCallback(async () => {
    try {
      if (!isAuthenticated) return;

      const refreshed = await keycloak.updateToken(60 * 2);
      if (!refreshed) return;

      keycloak.loadUserInfo().then((user) => setUser(user as UserInfo));
      // addRequestInterceptor(api, keycloak);
    } catch {
      // keycloak.logout();
      console.log('Error whale updating token');
    }
  }, [setUser, isAuthenticated]);

  useEffect(() => {
    const { debouncedFunc, cancel } = debounce(refreshToken, 500);
    const intervalId = setInterval(debouncedFunc, 10 * 1000);

    return () => {
      cancel();
      clearInterval(intervalId);
    };
  }, [isAuthenticated, refreshToken]);

  const addListenerLogout = () => {
    keycloak.onAuthLogout = () => keycloak.login();
  };

  const handleKeycloakInit = useCallback(async () => {
    try {
      setIsInitialized(true);
      setKeycloakInstance(keycloak);
      const silentCheckSsoRedirectUri = window.location.origin + '/silent-check-sso.html';

      const result = keycloak.didInitialize
        ? keycloak.authenticated
        : await keycloak.init({
            onLoad: 'check-sso',
            silentCheckSsoRedirectUri,
            pkceMethod: 'S256',
            enableLogging: true,
            checkLoginIframe: true,
          });
      if (!result) keycloak.login();

      const userInfo = await keycloak.loadUserInfo();

      setUser(userInfo as UserInfo);
      setIsAuthenticated(true);

      addListenerLogout();
      addRequestInterceptor(api, keycloak);
      addResponseInterceptor(api, keycloak);
      addRequestInterceptor(apiSilent, keycloak);
      addResponseInterceptor(apiSilent, keycloak);
      addRequestInterceptor(apiWorkflow, keycloak);
      addResponseInterceptor(apiWorkflow, keycloak);
    } catch {
      setIsAuthenticated(false);
    }
  }, [setIsAuthenticated, setIsInitialized, setKeycloakInstance, setUser]);

  useEffect(() => {
    const { cancel, debouncedFunc } = debounce(handleKeycloakInit, 0);
    debouncedFunc();

    return () => cancel();
  }, [handleKeycloakInit]);

  return <MemoizedChildren children={children} />;
}

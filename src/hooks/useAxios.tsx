import { AxiosError, AxiosInstance } from 'axios';
import Keycloak from 'keycloak-js';
import { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

export const useAxios = () => {
  const { t } = useTranslation();
  const requestInterceptorRef = useRef<number | null>(null);
  const responseInterceptorRef = useRef<number | null>(null);

  const addRequestInterceptor = useCallback((instance: AxiosInstance, keycloak: Keycloak) => {
    if (requestInterceptorRef.current !== null) {
      instance.interceptors.request.eject(requestInterceptorRef.current);
    }

    requestInterceptorRef.current = instance.interceptors.request.use((request) => {
      const keyCloakToken = keycloak.token;

      if (request.headers && keyCloakToken) {
        request.headers.Authorization = `Bearer ${keyCloakToken}`;
      }

      return request;
    });
  }, []);

  const addResponseInterceptor = useCallback((instance: AxiosInstance, keycloak: Keycloak) => {
    if (responseInterceptorRef.current !== null) {
      instance.interceptors.response.eject(responseInterceptorRef.current);
    }

    responseInterceptorRef.current = instance.interceptors.response.use(
      (response) => response,
      (err: AxiosError) => {
        if (err.response?.status === 403) {
          toast.error(t('common.auth.forbidden'));
          return Promise.reject(err);
        }
        if (err.response?.status === 401) {
          toast.error(t('common.auth.unauthorized'));

          setTimeout(() => keycloak.logout(), 3000);
          return Promise.reject(err);
        }

        return Promise.reject(err);
      }
    );
  }, []);
 

  return { addRequestInterceptor, addResponseInterceptor };
};

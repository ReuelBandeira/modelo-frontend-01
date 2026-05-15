/* eslint-disable @typescript-eslint/no-explicit-any */
import useSwitchLanguage from '@/hooks/useSwitchLanguageHook';
import { useEffect, useState } from 'react';

interface UseRemoteSwitchLanguage {
  switchAllLanguages: (languageCode: string) => any;
}

type UseRemoteSwitchLanguageType = () => UseRemoteSwitchLanguage;

export function useRemoteLanguage() {
  const [remoteHook, setRemoteHook] = useState<UseRemoteSwitchLanguageType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const localHook = useSwitchLanguage();

  useEffect(() => {
    let retryCount = 0;
    const maxRetries = 3;
    const retryDelay = 1000;
    let isMounted = true;

    const loadHook = async () => {
      try {
        setIsLoading(true);

        const module = await import('core-frontend/hooks/useSwitchLanguageHook');

        if (isMounted) {
          const hookFunction = module.useSwitchLanguage || module.default;

          if (typeof hookFunction === 'function') {
            setRemoteHook(() => hookFunction as UseRemoteSwitchLanguageType);
          } else {
            throw new Error('Hook de tema não encontrado no módulo remoto');
          }

          setIsLoading(false);
        }
      } catch (err) {
        console.error('Erro ao carregar tema remoto:', err);

        if (isMounted) {
          if (retryCount < maxRetries) {
            retryCount++;
            console.log(`Tentando novamente em ${retryDelay}ms... (${retryCount}/${maxRetries})`);
            setTimeout(loadHook, retryDelay);
          } else {
            setError(
              err instanceof Error ? err : new Error('Erro desconhecido ao carregar o hook')
            );
            setIsLoading(false);
          }
        }
      }
    };

    loadHook();

    return () => {
      isMounted = false;
    };
  }, []);

  const getHook = (): UseRemoteSwitchLanguage => {
    if (!remoteHook) return localHook;

    try {
      return remoteHook();
    } catch {
      return localHook;
    }
  };

  return {
    hook: getHook(),
    isLoading,
    error,
    isRemoteAvailable: !!remoteHook,
  };
}

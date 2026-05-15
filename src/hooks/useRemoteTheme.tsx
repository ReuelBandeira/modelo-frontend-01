import { useThemeContext } from '@/context/ThemeContext';
import { useEffect, useState } from 'react';

interface ThemeContextData {
  toggleTheme: () => void;
  isDarkMode: boolean;
}

type RemoteThemeHookType = () => ThemeContextData;

export function useRemoteTheme() {
  const [remoteHook, setRemoteHook] = useState<RemoteThemeHookType | null>(null);

  const localTheme = useThemeContext;

  useEffect(() => {
    let retryCount = 0;
    const maxRetries = 3;
    const retryDelay = 1000;
    let isMounted = true;

    const loadThemeContext = async () => {
      try {
        const module = await import('core-frontend/ThemeContext');

        if (isMounted) {
          const hookFunction = module.useTheme || module.default?.useTheme;

          if (typeof hookFunction === 'function') {
            setRemoteHook(() => hookFunction as RemoteThemeHookType);
          } else {
            throw new Error('Hook de tema não encontrado no módulo remoto');
          }
        }
      } catch {
        if (isMounted) {
          if (retryCount < maxRetries) {
            retryCount++;
            setTimeout(loadThemeContext, retryDelay);
          }
        }
      }
    };

    loadThemeContext();

    return () => {
      isMounted = false;
    };
  }, []);

  const getTheme = (): (() => ThemeContextData) => {
    if (!remoteHook) return localTheme;

    try {
      return remoteHook;
    } catch {
      return localTheme;
    }
  };

  return {
    theme: getTheme()(),
  };
}

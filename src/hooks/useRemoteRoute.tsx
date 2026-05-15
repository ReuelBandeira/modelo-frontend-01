import { useEffect, useState } from 'react';

export function useRemoteRoute() {
  const [remoteRoutes, setRemoteRoutes] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let retryCount = 0;
    const maxRetries = 3;
    const retryDelay = 1000;
    let isMounted = true;

    const loadRouteContext = async () => {
      try {
        setIsLoading(true);
        const CoreRoutes = await import('core-frontend/routes');
        if (isMounted) {
          const hookNavigate = CoreRoutes.router || CoreRoutes.default.router;

          if (typeof hookNavigate === 'object') {
            setRemoteRoutes(() => hookNavigate as any);
          } else {
            throw new Error('Hook de rota não encontrado no módulo remoto');
          }

          setIsLoading(false);
        }
      } catch (err) {
        console.error('Erro ao carregar tema remoto:', err);

        if (isMounted) {
          if (retryCount < maxRetries) {
            retryCount++;
            console.log(`Tentando novamente em ${retryDelay}ms... (${retryCount}/${maxRetries})`);
            setTimeout(loadRouteContext, retryDelay);
          } else {
            setError(err instanceof Error ? err : new Error('Erro desconhecido ao carregar tema'));
            setIsLoading(false);
          }
        }
      }
    };

    loadRouteContext();

    return () => {
      isMounted = false;
    };
  }, []);

  const fallbackNavigate = {
    navigate: () => console.log('Navegação não disponível em modo fallback'),
  };

  const getNavigate = (): any => {
    if (!remoteRoutes) return fallbackNavigate;

    try {
      return remoteRoutes;
    } catch (e) {
      console.error('Erro ao usar o hook de navigate remoto:', e);
      return fallbackNavigate;
    }
  };

  return {
    navigate: getNavigate(),
    isLoading,
    error,
  };
}

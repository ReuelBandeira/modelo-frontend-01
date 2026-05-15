import { describe, expect, it, vi, beforeEach } from 'vitest';

let requestInterceptorSuccess: (config: any) => any;
// let requestInterceptorError: (error: any) => any;
let responseInterceptorSuccess: (response: any) => any;
let responseInterceptorError: (error: any) => any;

vi.mock('axios', () => ({
  default: {
    create: () => ({
      interceptors: {
        request: {
          use: (onFulfilled: any, _: any) => {
            requestInterceptorSuccess = onFulfilled;
            // requestInterceptorError = onRejected;
          },
        },
        response: {
          use: (onFulfilled: any, onRejected: any) => {
            responseInterceptorSuccess = onFulfilled;
            responseInterceptorError = onRejected;
          },
        },
      },
    }),
  },
}));

describe('Configuração do Axios e Loading Global', () => {
  let configureLoading: (cb: (state: boolean) => void) => void;
  let mockSetLoading: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();

    const axiosModule = await import('./axios');
    configureLoading = axiosModule.configureLoading;

    mockSetLoading = vi.fn();
    configureLoading(mockSetLoading);
  });

  it('não deve mostrar o loader para requisições rápidas', async () => {
    requestInterceptorSuccess({});
    responseInterceptorSuccess({});

    await vi.runAllTimersAsync();

    expect(mockSetLoading).not.toHaveBeenCalledWith(true);
    expect(mockSetLoading).toHaveBeenCalledWith(false);
  });

  it('deve mostrar o loader para requisições lentas', async () => {
    requestInterceptorSuccess({});

    await vi.advanceTimersByTimeAsync(101);

    expect(mockSetLoading).toHaveBeenCalledWith(true);
    expect(mockSetLoading).toHaveBeenCalledTimes(1);

    responseInterceptorSuccess({});

    expect(mockSetLoading).toHaveBeenCalledWith(false);
    expect(mockSetLoading).toHaveBeenCalledTimes(2);
  });

  it('deve manter o loader ativo enquanto houver múltiplas requisições em andamento', async () => {
    requestInterceptorSuccess({});
    requestInterceptorSuccess({});

    await vi.advanceTimersByTimeAsync(101);

    expect(mockSetLoading).toHaveBeenCalledWith(true);
    expect(mockSetLoading).toHaveBeenCalledTimes(1);

    responseInterceptorSuccess({});

    expect(mockSetLoading).not.toHaveBeenCalledWith(false);

    responseInterceptorSuccess({});

    expect(mockSetLoading).toHaveBeenCalledWith(false);
  });

  it('deve esconder o loader se uma requisição falhar', async () => {
    requestInterceptorSuccess({});
    await vi.advanceTimersByTimeAsync(101);
    expect(mockSetLoading).toHaveBeenCalledWith(true);

    await responseInterceptorError({}).catch(() => {
    });

    expect(mockSetLoading).toHaveBeenCalledWith(false);
  });
});

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useAxios } from '@/hooks/useAxios';
import type { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'react-toastify';

vi.mock('react-toastify', () => ({
  toast: {
    error: vi.fn(),
  },
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('useAxios', () => {
  let mockAxiosInstance: AxiosInstance;
  let keycloak: any;
  let mockRequestUse: ReturnType<typeof vi.fn>;
  let mockResponseUse: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();

    mockRequestUse = vi.fn().mockReturnValue(1);
    mockResponseUse = vi.fn().mockReturnValue(2);

    mockAxiosInstance = {
      interceptors: {
        request: {
          use: mockRequestUse,
          eject: vi.fn(),
        },
        response: {
          use: mockResponseUse,
          eject: vi.fn(),
        },
      },
    } as unknown as AxiosInstance;

    keycloak = {
      token: 'mock-token',
      logout: vi.fn(),
    };
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('deve adicionar interceptor de resposta e lidar com status 403 e 401', async () => {
    const { result } = renderHook(() => useAxios());
    result.current.addResponseInterceptor(mockAxiosInstance, keycloak);

    const [, errorHandler] = mockResponseUse.mock.calls[0];

    const error401 = {
      response: {
        status: 401,
      },
    } as AxiosError;

    const error403 = {
      response: {
        status: 403,
      },
    } as AxiosError;

    const error500 = {
      response: {
        status: 500,
      },
    } as AxiosError;

    await expect(errorHandler(error401)).rejects.toBe(error401);
    expect(toast.error).toHaveBeenCalledWith('common.auth.unauthorized');

    vi.advanceTimersByTime(3000);
    expect(keycloak.logout).toHaveBeenCalled();

    await expect(errorHandler(error403)).rejects.toBe(error403);
    expect(toast.error).toHaveBeenCalledWith('common.auth.forbidden');

    await expect(errorHandler(error500)).rejects.toBe(error500);
    expect(toast.error).toHaveBeenCalledTimes(2);
  });
});

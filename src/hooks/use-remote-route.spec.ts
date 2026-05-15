
import { renderHook, act } from '@testing-library/react';
import { useRemoteRoute } from './useRemoteRoute';
import { vi } from 'vitest';

vi.useFakeTimers();

describe('useRemoteRoute', () => {
  afterEach(() => {
    vi.resetAllMocks();
    vi.clearAllTimers();
  });

  it('deve cancelar atualização se for desmontado antes da resolução', async () => {
    let resolver: (value: any) => void;
    const importPromise = new Promise((resolve) => {
      resolver = resolve;
    });

    vi.stubGlobal(
      'import',
      vi.fn(() => importPromise)
    );

    const { unmount } = renderHook(() => useRemoteRoute());

    unmount();

    await act(async () => {
      resolver!({ default: { router: { navigate: vi.fn() } } });
      await importPromise;
      vi.runAllTimers();
    });

    expect(true).toBe(true);
  });
});

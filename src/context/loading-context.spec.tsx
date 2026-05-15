import { renderHook, act } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LoadingProvider, useLoading } from './LoadingContext';

describe('LoadingContext', () => {
  it('deve fornecer o estado inicial com loading como false', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LoadingProvider>{children}</LoadingProvider>
    );

    const { result } = renderHook(() => useLoading(), { wrapper });

    expect(result.current.loading).toBe(false);
    expect(typeof result.current.setLoading).toBe('function');
  });

  it('deve atualizar o estado de loading quando setLoading é chamado', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <LoadingProvider>{children}</LoadingProvider>
    );
    const { result } = renderHook(() => useLoading(), { wrapper });

    act(() => {
      result.current.setLoading(true);
    });

    expect(result.current.loading).toBe(true);

    act(() => {
      result.current.setLoading(false);
    });

    expect(result.current.loading).toBe(false);
  });
});

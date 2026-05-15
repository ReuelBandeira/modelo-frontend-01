// hooks/useDebounce.spec.ts
import { renderHook } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('deve chamar a função apenas após o delay', () => {
    const mockFn = vi.fn();
    const { result } = renderHook(() => useDebounce(mockFn, 500));

    result.current('primeira');
    expect(mockFn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(499);
    expect(mockFn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mockFn).toHaveBeenCalledWith('primeira');
  });

  it('deve resetar o timeout se chamado novamente antes do delay', () => {
    const mockFn = vi.fn();
    const { result } = renderHook(() => useDebounce(mockFn, 500));

    result.current('chamada1');
    vi.advanceTimersByTime(300);
    result.current('chamada2');
    vi.advanceTimersByTime(499);
    expect(mockFn).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mockFn).toHaveBeenCalledWith('chamada2');
    expect(mockFn).toHaveBeenCalledTimes(1);
  });
});

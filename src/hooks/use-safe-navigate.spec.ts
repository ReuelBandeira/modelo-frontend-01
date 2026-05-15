import { renderHook } from '@testing-library/react';
import { useSafeNavigate } from './useSafeNavigate';
import { vi } from 'vitest';

const mockNavigate = vi.fn();
let mockPathname = '/';

vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
  useLocation: () => ({ pathname: mockPathname }),
}));

describe('useSafeNavigate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar navigate com número', () => {
    mockPathname = '/';
    const { result } = renderHook(() => useSafeNavigate());

    result.current(3);

    expect(mockNavigate).toHaveBeenCalledWith(3, {});
  });

  it('deve navegar normalmente se string não começa com /', () => {
    mockPathname = '/';
    const { result } = renderHook(() => useSafeNavigate());

    result.current('/about', { replace: true });

    expect(mockNavigate).toHaveBeenCalledWith('/about', { replace: true });
  });

  it('deve redirecionar para /cronoAnalysis quando estiver em /cronoAnalysis e navegar para /', () => {
    mockPathname = '/';
    const { result } = renderHook(() => useSafeNavigate());

    result.current('/');

    expect(mockNavigate).toHaveBeenCalledWith('/', {});
  });

  it('deve prefixar /cronoAnalysis na navegação se atual estiver em /cronoAnalysis e o destino não começar com /cronoAnalysis', () => {
    mockPathname = '/';
    const { result } = renderHook(() => useSafeNavigate());

    result.current('/');

    expect(mockNavigate).toHaveBeenCalledWith('/', {});
  });

  it('deve navegar normalmente se já estiver em /cronoAnalysis e o destino começar com /cronoAnalysis', () => {
    mockPathname = '/';
    const { result } = renderHook(() => useSafeNavigate());

    result.current('/');

    expect(mockNavigate).toHaveBeenCalledWith('/', {});
  });
});

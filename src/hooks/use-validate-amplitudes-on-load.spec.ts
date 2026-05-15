import { renderHook } from '@testing-library/react';
import { useValidateAmplitudesOnLoad } from './useValidateAmplitudesOnLoad';
import { vi } from 'vitest';

// Mock do store useRangeStore
const mockSetPosts = vi.fn();

vi.mock('@/store/range', () => ({
  useRangeStore: (selector: any) => {
    if (typeof selector === 'function') {
      // selector(state) retorna setPosts do estado mockado
      return selector({ setPosts: mockSetPosts });
    }
    return null;
  },
}));

describe('useValidateAmplitudesOnLoad', () => {
  beforeEach(() => {
    mockSetPosts.mockClear();
  });

  it('deve chamar setPosts com os índices das instruções que excedem amplitude > 3', () => {
    const collectMock = {
      workInstructions: [
        { workAmplitude: '2.5' },
        { workAmplitude: '3.1' },
        { workAmplitude: '3.0' },
        { workAmplitude: '5' },
      ],
    };

    renderHook(() => useValidateAmplitudesOnLoad(collectMock as any));

    // Espera setPosts ser chamado com índices 1 e 3 (valores > 3)
    expect(mockSetPosts).toHaveBeenCalledTimes(1);
    expect(mockSetPosts).toHaveBeenCalledWith([1, 3]);
  });

  it('não deve chamar setPosts se workInstructions for undefined', () => {
    const collectMock = {
      workInstructions: undefined,
    };

    renderHook(() => useValidateAmplitudesOnLoad(collectMock as any));

    expect(mockSetPosts).not.toHaveBeenCalled();
  });

  it('não deve chamar setPosts se collect for undefined', () => {
    renderHook(() => useValidateAmplitudesOnLoad(undefined));

    expect(mockSetPosts).not.toHaveBeenCalled();
  });
});

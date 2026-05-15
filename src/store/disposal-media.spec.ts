import { describe, it, expect, beforeEach } from 'vitest';
import { useDisposalMediaStore } from '@/store/disposalMedia';

describe('useDisposalMediaStore', () => {
  beforeEach(() => {
    useDisposalMediaStore.getState().clear();
  });

  it('deve calcular e armazenar min e max corretamente ao setar valores', () => {
    const id = 'test-id';
    const values = [10, 20, 30];

    useDisposalMediaStore.getState().setValues(id, values);

    const stored = useDisposalMediaStore.getState().getValue(id);

    expect(stored).toBeDefined();
    expect(stored?.min.toFixed(2)).toBe('18.00');
    expect(stored?.max.toFixed(2)).toBe('22.00');
  });

  it('deve retornar undefined se id não existir', () => {
    const value = useDisposalMediaStore.getState().getValue('nonexistent-id');
    expect(value).toBeUndefined();
  });

  it('deve limpar todos os valores ao chamar clear', () => {
    useDisposalMediaStore.getState().setValues('some-id', [5, 5, 5]);
    expect(Object.keys(useDisposalMediaStore.getState().valuesMap).length).toBe(
      1
    );

    useDisposalMediaStore.getState().clear();
    expect(Object.keys(useDisposalMediaStore.getState().valuesMap).length).toBe(
      0
    );
  });
});

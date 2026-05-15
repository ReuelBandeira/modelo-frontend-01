import { describe, it, expect, beforeEach } from 'vitest';
import { usePatternDeviationStore } from '@/store/patternDeviation';

describe('usePatternDeviationStore', () => {
  beforeEach(() => {
    usePatternDeviationStore.getState().clear();
  });

  it('deve calcular o desvio padrão corretamente com múltiplos valores', () => {
    const id = 'test-id';
    const values = [10, 12, 23, 23, 16, 23, 21, 16];

    usePatternDeviationStore.getState().setValues(id, values);
    const result = usePatternDeviationStore.getState().getValue(id);

    expect(result).toBeDefined();
    expect(result!.toFixed(3)).toBe('5.237');
  });

  it('deve retornar 0 se passado apenas um valor', () => {
    const id = 'single-value';
    const values = [42];

    usePatternDeviationStore.getState().setValues(id, values);
    const result = usePatternDeviationStore.getState().getValue(id);

    expect(result?.toNumber()).toBe(0);
  });

  it('deve retornar undefined para id inexistente', () => {
    const value = usePatternDeviationStore.getState().getValue('not-found');
    expect(value).toBeUndefined();
  });

  it('deve limpar os valores ao chamar clear', () => {
    usePatternDeviationStore.getState().setValues('a', [1, 2, 3]);
    expect(
      Object.keys(usePatternDeviationStore.getState().valuesMap).length
    ).toBe(1);

    usePatternDeviationStore.getState().clear();
    expect(
      Object.keys(usePatternDeviationStore.getState().valuesMap).length
    ).toBe(0);
  });
});

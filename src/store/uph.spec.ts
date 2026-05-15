import { describe, it, expect, beforeEach } from 'vitest';
import BigNumber from 'bignumber.js';
import { useUphStore } from '@/store/uph';

describe('useUphStore', () => {
  beforeEach(() => {
    useUphStore.getState().clear();
  });

  it('deve calcular o UPH e tempo padronizado corretamente', () => {
    const id = 'test-id';
    const yieldValue = new BigNumber(20);
    const effValue = new BigNumber(10);
    const qtdPostsValue = new BigNumber(2);
    const mean = new BigNumber(100);
    const freqValue = new BigNumber(12);

    useUphStore
      .getState()
      .setValues(id, yieldValue, effValue, qtdPostsValue, mean, freqValue);

    const result = useUphStore.getState().getValue(id);

    expect(result).toBeDefined();
    expect(result?.uph.toFixed(2)).toBe('126.32');
    expect(result?.standardizedTime.toFixed(2)).toBe('28.50');
  });

  it('deve retornar undefined se id não existir', () => {
    const result = useUphStore.getState().getValue('invalid-id');
    expect(result).toBeUndefined();
  });

  it('deve limpar o estado com clear()', () => {
    const id = 'temp';
    useUphStore
      .getState()
      .setValues(
        id,
        new BigNumber(10),
        new BigNumber(10),
        new BigNumber(1),
        new BigNumber(100),
        new BigNumber(12)
      );
    useUphStore.getState().clear();
    const result = useUphStore.getState().getValue(id);
    expect(result).toBeUndefined();
  });
});

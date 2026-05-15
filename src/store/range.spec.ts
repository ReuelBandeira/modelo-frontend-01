import { describe, expect, it, beforeEach } from 'vitest';
import { useRangeStore } from './range';

describe('useRangeStore', () => {
  beforeEach(() => {
    useRangeStore.getState().clear();
    useRangeStore.getState().resetPosts();
  });

  it('deve calcular corretamente o range (máximo - mínimo)', () => {
    const id = 'range-test';
    const values = [5, 10, 15, 20];

    useRangeStore.getState().setValues(id, values);
    const result = useRangeStore.getState().getValue(id);

    expect(result).toBeDefined();
    expect(result!.toFixed(2)).toBe('15.00'); // 20 - 5
  });

  it('deve retornar 0 para array vazio', () => {
    const id = 'empty';
    useRangeStore.getState().setValues(id, []);
    const result = useRangeStore.getState().getValue(id);

    expect(result).toBeDefined();
    expect(result!.toFixed(2)).toBe('0.00');
  });

  it('deve armazenar e retornar corretamente os posts', () => {
    const posts = [1, 2, 3];
    useRangeStore.getState().setPosts(posts);

    expect(useRangeStore.getState().posts).toEqual(posts);
  });

  it('deve resetar os posts para array vazio', () => {
    useRangeStore.getState().setPosts([1, 2]);
    useRangeStore.getState().resetPosts();

    expect(useRangeStore.getState().posts).toEqual([]);
  });

  it('deve limpar corretamente todos os valores do mapa', () => {
    useRangeStore.getState().setValues('test', [1, 2, 3]);
    useRangeStore.getState().clear();

    expect(useRangeStore.getState().valuesMap).toEqual({});
  });
});

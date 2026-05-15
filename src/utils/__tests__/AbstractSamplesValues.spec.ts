import { describe, expect, it } from 'vitest';
import { AbstractSamplesValues } from '../AbstractSamplesValues';
import { Samples } from '@/features/Requests/types/workinstructions';

describe('AbstractSamplesValues', () => {
  it('deve extrair e retornar todos os valores numéricos de um array de amostras', () => {
    const inputSamples: Samples[] = [
      { id: '1', samId: 1, samValue: 10 },
      { id: '2', samId: 2, samValue: 25.5 },
      { id: '3', samId: 3, samValue: 5 },
    ];

    const result = AbstractSamplesValues(inputSamples);

    expect(result).toEqual([10, 25.5, 5]);
  });

  it('deve filtrar corretamente os valores nulos do array', () => {
    const inputSamples: Samples[] = [
      { id: '1', samId: 1, samValue: 15 },
      { id: '2', samId: 2, samValue: null },
      { id: '3', samId: 3, samValue: 30 },
      { id: '4', samId: 4, samValue: null },
    ];

    const result = AbstractSamplesValues(inputSamples);
    expect(result).toEqual([15, 30]);
  });

  it('deve retornar um array vazio se o input for um array vazio', () => {
    const inputSamples: Samples[] = [];

    const result = AbstractSamplesValues(inputSamples);

    expect(result).toEqual([]);
  });

  it('deve retornar um array vazio se todas as amostras tiverem valor nulo', () => {
    const inputSamples: Samples[] = [
      { id: '1', samId: 1, samValue: null },
      { id: '2', samId: 2, samValue: null },
    ];

    const result = AbstractSamplesValues(inputSamples);

    expect(result).toEqual([]);
  });
});

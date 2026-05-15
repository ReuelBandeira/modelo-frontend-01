// tests/services/GetTurn.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetTurn } from './get-turn';
import { api } from '@/lib/axios';
import { mockTurnTurnResponse } from '@/test-utils/mocks/TurnResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetTurn service', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do turno corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockTurnTurnResponse });

    const result = await GetTurn({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/Shift/1');
    expect(result).toEqual(mockTurnTurnResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar turno');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetTurn({ id: 999 })).rejects.toThrow('Erro ao buscar turno');

    expect(api.get).toHaveBeenCalledWith('/Shift/999');
  });
});

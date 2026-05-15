// tests/services/GetTurns.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetTurns } from './get-turns';
import { api } from '@/lib/axios';
import { mockTurnsTurnResponse } from '@/test-utils/mocks/TurnResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetTurns service', () => {
  

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a lista de turnos corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockTurnsTurnResponse });

    const result = await GetTurns();

    expect(api.get).toHaveBeenCalledWith('/Shift');
    expect(result).toEqual(mockTurnsTurnResponse);
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao buscar turnos');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetTurns()).rejects.toThrow('Erro ao buscar turnos');

    expect(api.get).toHaveBeenCalledWith('/Shift');
  });
});

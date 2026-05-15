// tests/services/GetFilials.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetFilials } from './get-filials';
import { api } from '@/lib/axios';
import { mockFilialsFilialResponse } from '@/test-utils/mocks/FilialResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetFilials service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados das filiais com campos de paginação zerados', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockFilialsFilialResponse });

    const result = await GetFilials();

    expect(api.get).toHaveBeenCalledWith('/Center');
    expect(result).toEqual({
      data: mockFilialsFilialResponse,
      count: 0,
      limit: 0,
      page: 0,
      pages: 0,
    });
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao buscar filiais');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetFilials()).rejects.toThrow('Erro ao buscar filiais');

    expect(api.get).toHaveBeenCalledWith('/Center');
  });
});

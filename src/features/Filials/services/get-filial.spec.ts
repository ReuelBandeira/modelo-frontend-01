import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetFilial } from './get-filial';
import { api } from '@/lib/axios';
import { mockFilialFilialResponse } from '@/test-utils/mocks/FilialResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetFilial service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados da filial corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockFilialFilialResponse });

    const result = await GetFilial({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/Center/1');
    expect(result).toEqual(mockFilialFilialResponse);
  });

  it('deve lançar erro se a API falhar', async () => {
    const error = new Error('Erro ao buscar filial');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetFilial({ id: 2 })).rejects.toThrow('Erro ao buscar filial');

    expect(api.get).toHaveBeenCalledWith('/Center/2');
  });
});

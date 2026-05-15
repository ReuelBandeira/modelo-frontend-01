import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetVersion } from './get-version';
import { api } from '@/lib/axios';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: { version: string } }>,
  },
}));

describe('GetVersion service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a versão do sistema corretamente', async () => {
    const mockVersion = { version: '1.2.3' };

    (api.get as Mock).mockResolvedValue({
      data: mockVersion,
    });

    const result = await GetVersion();

    expect(api.get).toHaveBeenCalledWith('/System/Version');
    expect(result).toEqual(mockVersion);
  });

  it('deve lançar erro em caso de falha na requisição', async () => {
    (api.get as Mock).mockRejectedValue(new Error('Erro na API'));

    try {
      await GetVersion();
      throw new Error('Erro não foi lançado');
    } catch (error: any) {
      expect(error.message).toBe('Erro na API');
    }
  });
});

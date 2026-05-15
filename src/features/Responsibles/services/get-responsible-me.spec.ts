// tests/services/GetResponsibleMe.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetResponsibleMe } from './get-responsible-me';
import { api } from '@/lib/axios';
import { mockResponseResponsibleResponse } from '@/test-utils/mocks/ResponsibleResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetResponsibleMe service', () => {
  

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do responsável corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockResponseResponsibleResponse });

    const result = await GetResponsibleMe({
      keyUsePreferredUsername: 'joaosilva',
    });

    expect(api.get).toHaveBeenCalledWith('/UserKeycloak/me', {
      params: { keyUsePreferredUsername: 'joaosilva' },
    });

    expect(result).toEqual(mockResponseResponsibleResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar responsável');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetResponsibleMe({ keyUsePreferredUsername: 'erroteste' })
    ).rejects.toThrow('Erro ao buscar responsável');

    expect(api.get).toHaveBeenCalledWith('/UserKeycloak/me', {
      params: { keyUsePreferredUsername: 'erroteste' },
    });
  });
});

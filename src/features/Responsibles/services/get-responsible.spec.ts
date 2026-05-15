// tests/services/GetResponsible.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetResponsible } from './get-responsible';
import { api } from '@/lib/axios';
import { mockResponseResponsibleResponse } from '@/test-utils/mocks/ResponsibleResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetResponsible service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do responsável corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockResponseResponsibleResponse,
    });

    const result = await GetResponsible({ id: 10 });

    expect(api.get).toHaveBeenCalledWith('/UserKeycloak/10');
    expect(result).toEqual(mockResponseResponsibleResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar responsável');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetResponsible({ id: 999 })).rejects.toThrow(
      'Erro ao buscar responsável'
    );

    expect(api.get).toHaveBeenCalledWith('/UserKeycloak/999');
  });
});

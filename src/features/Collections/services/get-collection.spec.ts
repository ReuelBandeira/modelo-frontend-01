import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCollection } from './get-collection';
import { api } from '@/lib/axios';
import { mockDataGetRequestContent } from '@/test-utils/mocks/GetRequestContent';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetCollection service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados corretamente quando a requisição for bem-sucedida', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockDataGetRequestContent });

    const response = await GetCollection({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect/1');
    expect(response).toEqual(mockDataGetRequestContent);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro de rede');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetCollection({ id: 1 })).rejects.toThrow('Erro de rede');
    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect/1');
  });
});

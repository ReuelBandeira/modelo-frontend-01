// tests/services/GetRequest.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetRequest } from './get-request';
import { api } from '@/lib/axios';
import { mockDataGetRequestContent } from '@/test-utils/mocks/GetRequestContent';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetRequest service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados da requisição corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({ data: mockDataGetRequestContent });

    const result = await GetRequest({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/1');
    expect(result).toEqual(mockDataGetRequestContent);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar requisição');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetRequest({ id: 2 })).rejects.toThrow(
      'Erro ao buscar requisição'
    );

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/2');
  });
});

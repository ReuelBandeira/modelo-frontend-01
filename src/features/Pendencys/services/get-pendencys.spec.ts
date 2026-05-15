import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetPendencys } from './get-pendencys';
import { api } from '@/lib/axios';
import { mockDataCollectionResponse } from '@/test-utils/mocks/CollectionResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetPendencys service', () => {
  const mockHeaders = {
    'x-total-count': '50',
    'x-page-size': '10',
    'x-current-page': '2',
    'x-total-pages': '5',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados e cabeçalhos de paginação corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    const result = await GetPendencys({
      page: 2,
      limit: 10,
      Code: 'ABC123',
      CronStatus: 'Pendente',
      WorInsDocNumber: 'WOR001',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect', {
      headers: { 'X-Page-Number': '2', 'X-Page-Size': 10 },
      params: {
        CronStatus: 'Pendente',
        Code: 'ABC123',
        WorInsDocNumber: 'WOR001',
      },
    });

    expect(result).toEqual({
      data: mockDataCollectionResponse,
      count: 50,
      limit: 10,
      page: 1, // 2 - 1
      pages: 5,
    });
  });

  it('deve assumir page = 1 quando não for informado', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    await GetPendencys({
      page: undefined,
      limit: 20,
      Code: null,
      CronStatus: null,
      WorInsDocNumber: null,
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect', {
      headers: { 'X-Page-Number': '1', 'X-Page-Size': 20 },
      params: {
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
      },
    });
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar pendências');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetPendencys({
        page: 1,
        limit: 10,
        Code: null,
        CronStatus: null,
        WorInsDocNumber: null,
      })
    ).rejects.toThrow('Erro ao buscar pendências');

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/collect',
      expect.any(Object)
    );
  });
});

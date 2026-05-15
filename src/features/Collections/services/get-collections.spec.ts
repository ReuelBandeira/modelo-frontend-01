import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCollections } from './get-collections';
import { api } from '@/lib/axios';
import { mockDataCollectionResponse } from '@/test-utils/mocks/CollectionResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetCollections service', () => {
  const mockHeaders = {
    'x-total-count': '100',
    'x-page-size': '10',
    'x-current-page': '2',
    'x-total-pages': '10',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar dados corretamente quando a requisição for bem-sucedida', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    const response = await GetCollections({
      page: 2,
      limit: 10,
      CronStatus: 'Concluído',
      Code: null,
      WorInsDocNumber: null,
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect', {
      headers: { 'X-Page-Number': '2', 'X-Page-Size': 10 },
      params: {
        CronStatus: 'Concluído',
        Code: null,
        WorInsDocNumber: null,
      },
    });

    expect(response).toEqual({
      data: mockDataCollectionResponse,
      count: 100,
      limit: 10,
      page: 1,
      pages: 10,
    });
  });

  it('deve usar page 1 como fallback se page for undefined', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    await GetCollections({
      page: undefined,
      limit: 10,
      CronStatus: null,
      Code: null,
      WorInsDocNumber: null,
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/collect', {
      headers: { 'X-Page-Number': '1', 'X-Page-Size': 10 },
      params: {
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
      },
    });
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro de rede');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetCollections({
        page: 1,
        limit: 10,
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
      })
    ).rejects.toThrow('Erro de rede');
  });
});

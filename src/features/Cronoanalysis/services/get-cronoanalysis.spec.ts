
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCronoanalysis } from './get-cronoanalysis';
import { api } from '@/lib/axios';
import { mockDataCollectionResponse } from '@/test-utils/mocks/CollectionResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetCronoanalysis service', () => {
  const mockHeaders = {
    'x-total-count': '100',
    'x-page-size': '10',
    'x-current-page': '2',
    'x-total-pages': '10',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados corretamente quando a requisição for bem-sucedida', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    const response = await GetCronoanalysis({
      page: 2,
      limit: 10,
      CronStatus: 'Concluído',
      Code: 'XYZ',
      WorInsDocNumber: '123',
      CronId: null,
      SortOrder: 'asc',
      OrderBy: 'name',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest', {
      headers: { 'X-Page-Number': '2', 'X-Page-Size': 10 },
      params: {
        CronStatus: 'Concluído',
        Code: 'XYZ',
        WorInsDocNumber: '123',
        CronId: null,
        SortOrder: 'asc',
        OrderBy: 'name',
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

  it('deve usar page = 1 se não for fornecido', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockDataCollectionResponse,
      headers: mockHeaders,
    });

    await GetCronoanalysis({
      page: undefined,
      limit: 10,
      CronStatus: null,
      Code: null,
      WorInsDocNumber: null,
      CronId: null,
      SortOrder: 'desc',
      OrderBy: 'status',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest', {
      headers: { 'X-Page-Number': '1', 'X-Page-Size': 10 },
      params: {
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
        CronId: null,
        SortOrder: 'desc',
        OrderBy: 'status',
      },
    });
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro na API');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetCronoanalysis({
        page: 1,
        limit: 10,
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
        CronId: null,
        SortOrder: 'asc',
        OrderBy: 'name',
      })
    ).rejects.toThrow('Erro na API');

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest',
      expect.any(Object)
    );
  });
});

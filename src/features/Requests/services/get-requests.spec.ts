// tests/services/GetRequests.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetRequests } from './get-requests';
import { api } from '@/lib/axios';
import { mockRequestsRequestResponse } from '@/test-utils/mocks/RequestResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetRequests service', () => {

  const mockHeaders = {
    'x-total-count': '40',
    'x-page-size': '20',
    'x-current-page': '2',
    'x-total-pages': '2',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockRequestsRequestResponse,
      headers: mockHeaders,
    });

    const result = await GetRequests({
      page: 2,
      limit: 20,
      Code: 'REQ001',
      CronStatus: 'Aberta',
      WorInsDocNumber: 'DOC123',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest', {
      headers: {
        'X-Page-Number': '2',
        'X-Page-Size': 20,
      },
      params: {
        CronStatus: 'Aberta',
        Code: 'REQ001',
        WorInsDocNumber: 'DOC123',
      },
    });

    expect(result).toEqual({
      data: mockRequestsRequestResponse,
      count: 40,
      limit: 20,
      page: 1, // 2 - 1
      pages: 2,
    });
  });

  it('deve usar page = 1 quando for undefined', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockRequestsRequestResponse,
      headers: mockHeaders,
    });

    await GetRequests({
      page: undefined,
      limit: 10,
      Code: null,
      CronStatus: null,
      WorInsDocNumber: null,
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest', {
      headers: {
        'X-Page-Number': '1',
        'X-Page-Size': 10,
      },
      params: {
        CronStatus: null,
        Code: null,
        WorInsDocNumber: null,
      },
    });
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar requisições');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetRequests({
        page: 1,
        limit: 10,
        Code: null,
        CronStatus: null,
        WorInsDocNumber: null,
      })
    ).rejects.toThrow('Erro ao buscar requisições');

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest',
      expect.any(Object)
    );
  });
});

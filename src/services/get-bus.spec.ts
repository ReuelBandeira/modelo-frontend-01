import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetBUs } from './get-bus';
import { apiSilent } from '@/lib/axios';
import { mockDataBuResponse } from '@/test-utils/mocks/BuResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: typeof mockDataBuResponse;
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetBUs service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    const mockHeaders = {
      'x-total-count': '20',
      'x-page-size': '10',
      'x-current-page': '2',
      'x-total-pages': '2',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockDataBuResponse,
      headers: mockHeaders,
    });

    const result = await GetBUs({ page: 2, limit: 10, bu: 'São Paulo' });

    expect(apiSilent.get).toHaveBeenCalledWith('BusinessUnit?Name=São Paulo', {
      headers: {
        'X-Page-Number': '2',
        'X-Page-Size': 10,
      },
    });

    expect(result).toEqual({
      data: mockDataBuResponse,
      count: 20,
      limit: 10,
      page: 1, // current-page - 1
      pages: 2,
    });
  });
});

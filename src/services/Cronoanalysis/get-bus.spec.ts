// tests/services/GetBusInCrono.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetBusInCrono } from './get-bus';
import { apiSilent } from '@/lib/axios';
import type { BuResponse, GetBuContent } from '@/interfaces/Cronoanalysis/IBus';
import { mockDataBuResponse } from '@/test-utils/mocks/BuResponse';

// Mock tipado do apiSilent.get
vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config: {
        params: Record<string, string | boolean | undefined>;
        headers: Record<string, string | number | undefined>;
      }
    ) => Promise<{ data: BuResponse[]; headers: Record<string, string> }>,
  },
}));

describe('GetBusInCrono service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar dados de unidades de negócio com paginação', async () => {
    

    const mockHeaders = {
      'x-total-count': '20',
      'x-page-size': '5',
      'x-current-page': '2',
      'x-total-pages': '4',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockDataBuResponse,
      headers: mockHeaders,
    });

    const result = await GetBusInCrono({
      page: 2,
      limit: 5,
      name: 'Unidade',
      status: true,
    });

    expect(apiSilent.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/BusinessUnit',
      {
        params: {
          Name: 'Unidade',
          Status: true,
        },
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 5,
        },
      }
    );

    const expected: GetBuContent = {
      data: mockDataBuResponse,
      count: 20,
      limit: 5,
      page: 1, // current-page - 1
      pages: 4,
    };

    expect(result).toEqual(expected);
  });
});

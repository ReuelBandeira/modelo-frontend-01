import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetReportsByBu } from './get-reports-by-bu';
import { api } from '@/lib/axios';
import type { CronBuResponse } from '@/@types/reports/chronoanalysis-by-bu';
import { mockDataBuResponse } from '@/test-utils/mocks/BuResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: CronBuResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetReportsByBu service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {

    const mockHeaders = {
      'x-total-count': '25',
      'x-page-size': '5',
      'x-current-page': '2',
      'x-total-pages': '5',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockDataBuResponse,
      headers: mockHeaders,
    });

    const result = await GetReportsByBu({
      page: 2,
      limit: 5,
      BusId: 1,
      CenId: 10,
      DateStart: '2025-07-01',
      DateEnd: '2025-07-31',
      temp: 'qualquer-coisa',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/FilterByBU', {
      headers: {
        'X-Page-Number': '2',
        'X-Page-Size': 5,
      },
      params: {
        BusId: 1,
        CenId: 10,
        DateStart: '2025-07-01',
        DateEnd: '2025-07-31',
      },
    });

    expect(result).toEqual({
      data: mockDataBuResponse,
      count: 25,
      limit: 5,
      page: 1,
      pages: 5,
    });
  });
});

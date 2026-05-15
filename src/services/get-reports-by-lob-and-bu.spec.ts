import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetReportsByLobBu } from './get-reports-by-lob-and-bu';
import { api } from '@/lib/axios';
import type { CronLobBuResponse } from '@/@types/reports/chronoanalysis-by-lob-and-bu';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: CronLobBuResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetReportsByLobBu service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    const mockData: CronLobBuResponse[] = [
      {
        cronId: 1,
        cronLob: 200,
        dataStandardTime: 100,
        busName: 'Unidade SP',
      },
    ];

    const mockHeaders = {
      'x-total-count': '50',
      'x-page-size': '10',
      'x-current-page': '2',
      'x-total-pages': '5',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockData,
      headers: mockHeaders,
    });

    const result = await GetReportsByLobBu({
      page: 2,
      limit: 10,
      BusId: 1,
      CenId: 2,
      DateStart: '2025-07-01',
      DateEnd: '2025-07-31',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/FilterLobAndBu',
      {
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 10,
        },
        params: {
          BusId: 1,
          CenId: 2,
          DateStart: '2025-07-01',
          DateEnd: '2025-07-31',
        },
      }
    );

    expect(result).toEqual({
      data: mockData,
      count: 50,
      limit: 10,
      page: 1,
      pages: 5,
    });
  });
});

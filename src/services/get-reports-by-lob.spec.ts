import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetReportsByLob } from './get-reports-by-lob';
import { api } from '@/lib/axios';
import type { CronLobResponse } from '@/@types/reports/chronoanalysis-by-lob';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: CronLobResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetReportsByLob service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    const mockData: CronLobResponse[] = [
      {
        cronId: 1,
        cronLob: 1001,
        cronProduct: 'Produto XPTO',
        workInstructionNumber: 'WI-123',
        cronRevisionVersion: 2,
        cronStudyReview: 'Versão B',
        cronStatus: 1,
      },
    ];

    const mockHeaders = {
      'x-total-count': '30',
      'x-page-size': '10',
      'x-current-page': '3',
      'x-total-pages': '3',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockData,
      headers: mockHeaders,
    });

    const result = await GetReportsByLob({
      page: 3,
      limit: 10,
      DataLob: 1001,
      CenId: 22,
      DateStart: '2025-07-01',
      DateEnd: '2025-07-31',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/FilterByLob', {
      headers: {
        'X-Page-Number': '3',
        'X-Page-Size': 10,
      },
      params: {
        DataLob: 1001,
        CenId: 22,
        DateStart: '2025-07-01',
        DateEnd: '2025-07-31',
      },
    });

    expect(result).toEqual({
      data: mockData,
      count: 30,
      limit: 10,
      page: 2,
      pages: 3,
    });
  });
});

import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetReportsByOwner } from './get-reports-by-owner';
import { api } from '@/lib/axios';
import type { CronOwnerResponse } from '@/@types/reports/chronoanalysis-by-owner';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: CronOwnerResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetReportsByOwner service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    const mockData: CronOwnerResponse[] = [
      {
        cronId: 1,
        cronLob: 101,
        cronProduct: 'Produto A',
        workInstructionNumber: 'WI-001',
        cronRevisionVersion: 1,
        cronStudyReview: 'v1',
        cronDeadLine: '2025-08-01T00:00:00Z',
        cronStatus: 1,
        ownerName: 'João Silva',
      },
    ];

    const mockHeaders = {
      'x-total-count': '25',
      'x-page-size': '10',
      'x-current-page': '2',
      'x-total-pages': '3',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockData,
      headers: mockHeaders,
    });

    const result = await GetReportsByOwner({
      page: 2,
      limit: 10,
      CronOwnerId: 7,
      CronStatus: 1,
      CenId: 5,
      DateStart: '2025-07-01',
      DateEnd: '2025-07-31',
      temp: 'qualquer-coisa',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/FilterByOwner',
      {
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 10,
        },
        params: {
          CronOwnerId: 7,
          CronStatus: 1,
          CenId: 5,
          DateStart: '2025-07-01',
          DateEnd: '2025-07-31',
        },
      }
    );

    expect(result).toEqual({
      data: mockData,
      count: 25,
      limit: 10,
      page: 1,
      pages: 3,
    });
  });
});

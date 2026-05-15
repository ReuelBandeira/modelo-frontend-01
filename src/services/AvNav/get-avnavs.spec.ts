import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetAvnavs } from '@/services/AvNav/get-avnavs';
import { api } from '@/lib/axios';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetAvnavs service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com os parâmetros corretos e retornar os dados paginados', async () => {
    const mockData: IAvnavListResponse[] = [
      {
        id: 1,
        videoUrl: 'http://video.mp4',
        fileName: 'video.mp4',
        videoDuration: 120,
        videoSizeBytes:300,
        cronId: 10,
        workId: 20,
        status: 'ACTIVE',
        maskType: 1,
        createdById: 1,
        createdBy: 'user',
        createdAt: '2025-01-01',
        updatedAt: null,
        deletedAt: null,
        actionsCompletedCount: 2,
        actionsTotalCount: 5,
        configWorkInstruction: {
          worInsId: 1,
          worInsDocNumber: 'WI-001',
          worInsReviewNumber: 1,
        },
        dataAnalysis: {
          addsValue: '10',
          doesNotAddValue: '5',
          waste: '2',
          totalTime: '17',
          distributionChart: [],
          legendDistributionChart: {
            avLabel: 'AV',
            avValue: '10',
            navLabel: 'NAV',
            navValue: '5',
            wasteLabel: 'W',
            wasteValue: '2',
          },
          workZoneChart: [],
          legendWorkZoneChart: {
            aLabel: 'A',
            aValue: '1',
            aaLabel: 'AA',
            aaValue: '2',
          },
          wasteCount: 1,
        },
        cronoanalysisRequest: {
          dataLob: 123,
        },
        workInstruction: {
          workId: 20,
          workAcronym: 'WI',
          workName: 'Work Instruction',
          createdAt: '2025-01-01',
          updatedAt: null,
          workCollecId: 99,
          workOperatorName: 'Operator',
          workStandardTime: 100,
          samples: [],
          cronoanalysisRequest: null,
        },
      },
    ];

    (api.get as any).mockResolvedValue({
      data: mockData,
      headers: {
        'x-total-count': '1',
        'x-page-size': '10',
        'x-current-page': '1',
        'x-total-pages': '1',
      },
    });

    const result = await GetAvnavs({
      page: 0,
      limit: 10,
      Status: 1,
      CronId: 10,
    });

    expect(api.get).toHaveBeenCalledWith('/AvNavStudy', {
      params: {
        Status: 1,
        CronId: 10,
      },
      headers: {
        'X-Page-Number': '0',
        'X-Page-Size': 10,
      },
    });

    expect(result).toEqual({
      data: mockData,
      count: 1,
      limit: 10,
      page: 0,
      pages: 1,
    });
  });

  it('deve chamar a API sem filtros quando não forem informados', async () => {
    (api.get as any).mockResolvedValue({
      data: [],
      headers: {
        'x-total-count': '0',
        'x-page-size': '10',
        'x-current-page': '1',
        'x-total-pages': '0',
      },
    });

    const result = await GetAvnavs({
      page: undefined,
      limit: 10,
    });

    expect(api.get).toHaveBeenCalledWith('/AvNavStudy', {
      params: {},
      headers: {
        'X-Page-Number': '1',
        'X-Page-Size': 10,
      },
    });

    expect(result).toEqual({
      data: [],
      count: 0,
      limit: 10,
      page: 0,
      pages: 0,
    });
  });
});

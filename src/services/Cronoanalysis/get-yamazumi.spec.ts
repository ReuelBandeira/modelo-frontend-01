import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { api } from '@/lib/axios';
import { getYamazumiByCronId, YamazumiResponse } from './get-yamazumi';

// Mock do axios
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: YamazumiResponse[] }>,
  },
}));

describe('getYamazumiByCronId service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do yamazumi pelo cronId', async () => {
    const cronId = 66;

    const mockResponse: YamazumiResponse[] = [
      {
        barChart: {
          cronId: 66,
          workId: 191,
          avnavOperations: [
            {
              id: 1,
              typeOperation: 'AV',
              classification: 1,
              workArea: 1,
              totalTime: 0.5,
            },
          ],
          isBottleneck: false,
          isAvnav: true,
          totalTime: 0.5,
        },
        pieChart: {
          av: 0.5,
          nav: null,
          waste: null,
        },
      },
      {
        barChart: {
          cronId: 66,
          workId: 192,
          avnavOperations: [],
          isBottleneck: true,
          isAvnav: false,
          totalTime: 1.2,
        },
        pieChart: {
          av: null,
          nav: 1.2,
          waste: null,
        },
      },
    ];

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await getYamazumiByCronId(cronId);

    expect(api.get).toHaveBeenCalledWith(
      `CronoanalysisRequest/yamazumi/${cronId}`
    );

    expect(result).toEqual(mockResponse);
  });
});

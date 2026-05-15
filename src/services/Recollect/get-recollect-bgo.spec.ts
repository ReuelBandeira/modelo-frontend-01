import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetBGO, BGOResponse } from './get-recollect-bgo';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: BGOResponse[] }>,
  },
}));

describe('GetBGO service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados de BGO', async () => {
    const mockResponse: BGOResponse[] = [
      {
        workId: 1,
        workName: 'Operação 1',
        workCronTime1: 120,
        workCronTime2: 130,
        percentage1: 55,
        percentage2: 45,
        isAvnav: true,
        isBottleneck: false,
      },
      {
        workId: 2,
        workName: 'Operação 2',
        workCronTime1: 200,
        workCronTime2: 210,
        percentage1: 60,
        percentage2: 40,
        isAvnav: null,
        isBottleneck: true,
      },
    ];

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetBGO(10);

    expect(api.get).toHaveBeenCalledWith(
      'CronoanalysisRequest/gbo/10'
    );

    expect(result).toEqual(mockResponse);
  });
});

import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetDashboard } from './get-dashboard';
import { api } from '@/lib/axios';
import type { IDashboard } from '@/interfaces/Dashboard/IDashboard';
import { mockDataIDashboard } from '@/test-utils/mocks/IDashboard';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{ data: IDashboard }>,
  },
}));

describe('GetDashboard service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do dashboard corretamente', async () => {
    (api.get as Mock).mockResolvedValue({
      data: mockDataIDashboard,
    });

    const result = await GetDashboard({
      CenId: 1,
      DateStart: '2025-07-01',
      DateEnd: '2025-07-31',
    });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/Dashboard', {
      params: {
        CenId: 1,
        DateStart: '2025-07-01',
        DateEnd: '2025-07-31',
      },
    });

    expect(result).toEqual(mockDataIDashboard);
  });
});

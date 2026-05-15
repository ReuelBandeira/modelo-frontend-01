// tests/services/GetResponsiblesInCrono.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetResponsiblesInCrono } from './get-responsibles';
import { apiSilent } from '@/lib/axios';
import type {
  ResponsibleResponse,
  GetResponsibleContent,
} from '@features/Responsibles/types/responsibles';
import { mockResponsiblesResponsibleResponse } from '@/test-utils/mocks/ResponsibleResponse';

// Mock tipado do apiSilent.get
vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config: {
        params: Record<string, string | undefined>;
        headers: Record<string, string | number | undefined>;
      }
    ) => Promise<{
      data: ResponsibleResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetResponsiblesInCrono service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve buscar responsáveis com filtros e retornar os dados paginados', async () => {
    const mockHeaders = {
      'x-total-count': '12',
      'x-page-size': '6',
      'x-current-page': '2',
      'x-total-pages': '2',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockResponsiblesResponsibleResponse,
      headers: mockHeaders,
    });

    const result = await GetResponsiblesInCrono({
      page: 2,
      limit: 6,
      name: 'Responsável',
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/CronoanalysisRequest/User', {
      params: {
        Name: 'Responsável',
      },
      headers: {
        'X-Page-Number': '2',
        'X-Page-Size': 6,
      },
    });

    const expected: GetResponsibleContent = {
      data: mockResponsiblesResponsibleResponse,
      count: 12,
      limit: 6,
      page: 1,
      pages: 2,
    };

    expect(result).toEqual(expected);
  });
});

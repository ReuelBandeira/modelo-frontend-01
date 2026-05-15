// tests/services/GetCentersInCrono.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetCentersInCrono } from './get-centers';
import { apiSilent } from '@/lib/axios';
import type {
  FilialResponse,
  GetFilialContent,
} from '@/features/Filials/types/filials';
import { mockFilialsFilialResponse } from '@/test-utils/mocks/FilialResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config: {
        params: Record<string, string | boolean | undefined>;
        headers: Record<string, string | number | undefined>;
      }
    ) => Promise<{ data: FilialResponse[]; headers: Record<string, string> }>,
  },
}));

describe('GetCentersInCrono service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve buscar filiais com paginação e filtros, e retornar os dados corretamente', async () => {
    const mockHeaders = {
      'x-total-count': '40',
      'x-page-size': '10',
      'x-current-page': '3',
      'x-total-pages': '4',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockFilialsFilialResponse,
      headers: mockHeaders,
    });

    const result = await GetCentersInCrono({
      page: 3,
      limit: 10,
      name: 'Centro',
      status: true,
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/CronoanalysisRequest/center', {
      params: {
        Name: 'Centro',
        Status: true,
      },
      headers: {
        'X-Page-Number': '3',
        'X-Page-Size': 10,
      },
    });

    const expected: GetFilialContent = {
      data: mockFilialsFilialResponse,
      count: 40,
      limit: 10,
      page: 2,
      pages: 4,
    };

    expect(result).toEqual(expected);
  });
});

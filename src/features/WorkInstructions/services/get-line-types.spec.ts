// tests/services/getLineTypes.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { getLineTypes, GetLineTypesParam } from './get-line-types';
import { apiSilent } from '@lib/axios';
import type { LineTypeResponse } from '@/features/WorkInstructions/types/line-types';
import { mockDataLineTypeResponse } from '@/test-utils/mocks/LineTypeResponse';

vi.mock('@lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config?: { headers: Record<string, string | number | undefined> }
    ) => Promise<{ data: LineTypeResponse[]; headers: Record<string, string> }>,
  },
}));

describe('getLineTypes service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar dados com paginação corretamente', async () => {
    const mockHeaders = {
      'x-total-count': '100',
      'x-page-size': '10',
      'x-current-page': '2',
      'x-total-pages': '10',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockDataLineTypeResponse,
      headers: mockHeaders,
    });

    const params: GetLineTypesParam = { page: 2, limit: 10, name: 'abc' };

    const result = await getLineTypes(params);

    expect(apiSilent.get).toHaveBeenCalledWith('/LineType?Name=abc', {
      headers: { 'X-Page-Number': '2', 'X-Page-Size': 10 },
    });

    expect(result).toEqual({
      data: mockDataLineTypeResponse,
      count: 100,
      limit: 10,
      page: 1,
      pages: 10,
    });
  });
});

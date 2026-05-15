import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetSecondaryProducts } from './get-secondary-products';
import { apiSilent } from '@/lib/axios';
import { mockDataWorkInstructionWithSecondaryProductsResponse } from '@/test-utils/mocks/WorkInstructionWithSecondaryProductsResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: typeof mockDataWorkInstructionWithSecondaryProductsResponse;
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetSecondaryProducts service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados paginados corretamente', async () => {
    const mockHeaders = {
      'x-total-count': '10',
      'x-page-size': '5',
      'x-current-page': '2',
      'x-total-pages': '3',
    };

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockDataWorkInstructionWithSecondaryProductsResponse,
      headers: mockHeaders,
    });

    const result = await GetSecondaryProducts({ page: 2, limit: 5, id: 123 });

    expect(apiSilent.get).toHaveBeenCalledWith(
      'ConfigWorkInstruction/secondary/products/123',
      {
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 5,
        },
      }
    );

    expect(result).toEqual({
      data: mockDataWorkInstructionWithSecondaryProductsResponse,
      count: 10,
      limit: 5,
      page: 1,
      pages: 3,
    });
  });
});

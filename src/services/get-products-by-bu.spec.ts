import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetProductsByBU } from './get-products-by-bu';
import { apiSilent } from '@/lib/axios';
import type { ProductResponse } from '@/features/Products/types/products';
import {
  mockDataProductResponse,
  mockHeaders,
} from '@/test-utils/mocks/GetProductContent';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string,
      config?: unknown
    ) => Promise<{
      data: ProductResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('GetProductsByBU service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os produtos com paginação corretamente', async () => {
    (apiSilent.get as Mock).mockResolvedValue({
      data: [mockDataProductResponse],
      headers: mockHeaders,
    });

    const result = await GetProductsByBU({
      page: 2,
      limit: 10,
      name: 'Produto',
      busId: '10',
      proId: '1',
    });

    expect(apiSilent.get).toHaveBeenCalledWith(
      'BusinessUnit/products?Name=Produto&BusId=10&ProId=1',
      {
        headers: {
          'X-Page-Number': '2',
          'X-Page-Size': 10,
        },
      }
    );

    expect(result).toEqual({
      data: [mockDataProductResponse],
      count: 100,
      limit: 10,
      page: 1,
      pages: 10,
    });
  });
});

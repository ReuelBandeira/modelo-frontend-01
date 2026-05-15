
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetProducts } from './get-products';
import { apiSilent } from '@/lib/axios';
import { mockProductsProductResponse } from '@/test-utils/mocks/ProductResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn(),
  },
}));

describe('GetProducts service', () => {
  

  const mockHeaders = {
    'x-total-count': '100',
    'x-page-size': '10',
    'x-current-page': '3',
    'x-total-pages': '10',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os produtos com dados de paginação corretamente', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({
      data: mockProductsProductResponse,
      headers: mockHeaders,
    });

    const result = await GetProducts({
      page: 3,
      limit: 10,
      product: 'PROD001',
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/Product?Code=PROD001', {
      headers: {
        'X-Page-Number': '3',
        'X-Page-Size': 10,
      },
    });

    expect(result).toEqual({
      data: mockProductsProductResponse,
      count: 100,
      limit: 10,
      page: 2, // 3 - 1
      pages: 10,
    });
  });

  it('deve assumir page 1 se não for informado', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({
      data: mockProductsProductResponse,
      headers: mockHeaders,
    });

    await GetProducts({
      page: undefined,
      limit: 20,
      product: 'PROD002',
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/Product?Code=PROD002', {
      headers: {
        'X-Page-Number': '1',
        'X-Page-Size': 20,
      },
    });
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar produtos');
    (apiSilent.get as any).mockRejectedValueOnce(error);

    await expect(
      GetProducts({
        page: 1,
        limit: 10,
        product: 'INVALID',
      })
    ).rejects.toThrow('Erro ao buscar produtos');

    expect(apiSilent.get).toHaveBeenCalledWith('/Product?Code=INVALID', {
      headers: {
        'X-Page-Number': '1',
        'X-Page-Size': 10,
      },
    });
  });
});

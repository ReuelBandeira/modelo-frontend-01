import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetProduct } from './get-product';
import { apiSilent } from '@/lib/axios';
import { mockProductProductResponse } from '@/test-utils/mocks/ProductResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn(),
  },
}));

describe('GetProduct service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do produto corretamente', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({
      data: mockProductProductResponse,
    });

    const result = await GetProduct({ id: 1 });

    expect(apiSilent.get).toHaveBeenCalledWith('/Product/1');
    expect(result).toEqual(mockProductProductResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar produto');
    (apiSilent.get as any).mockRejectedValueOnce(error);

    await expect(GetProduct({ id: 2 })).rejects.toThrow(
      'Erro ao buscar produto'
    );

    expect(apiSilent.get).toHaveBeenCalledWith('/Product/2');
  });
});


import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetValidateItVersion } from './get-validate-it-version';
import { api } from '@/lib/axios';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetValidateItVersion service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar { data: true } quando a versão for válida', async () => {
    (api.get as any).mockResolvedValueOnce({ data: true });

    const result = await GetValidateItVersion({
      productId: 1,
      reviewNumber: 2,
      docNumber: 'ABC123',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/Validate/1/2/ABC123'
    );
    expect(result).toEqual({ data: true });
  });

  it('deve retornar { data: false } quando a versão não for válida', async () => {
    (api.get as any).mockResolvedValueOnce({ data: false });

    const result = await GetValidateItVersion({
      productId: 99,
      reviewNumber: 1,
      docNumber: 'XYZ000',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/Validate/99/1/XYZ000'
    );
    expect(result).toEqual({ data: false });
  });

  it('deve lançar erro quando a API falhar', async () => {
    const error = new Error('Erro ao validar versão');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(
      GetValidateItVersion({
        productId: 3,
        reviewNumber: 5,
        docNumber: 'ERR999',
      })
    ).rejects.toThrow('Erro ao validar versão');

    expect(api.get).toHaveBeenCalledWith(
      '/CronoanalysisRequest/Validate/3/5/ERR999'
    );
  });
});

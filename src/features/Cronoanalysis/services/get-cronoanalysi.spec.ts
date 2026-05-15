import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCronoanalysi } from './get-cronoanalysi';
import { api } from '@/lib/axios';
import { mockResponseGetCronoanalysisContent } from '@/test-utils/mocks/GetCronoanalysisContent';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetCronoanalysi service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados corretamente quando a requisição for bem-sucedida', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockResponseGetCronoanalysisContent,
    });

    const response = await GetCronoanalysi({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/1');
    expect(response).toEqual(mockResponseGetCronoanalysisContent);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao buscar cronoanálise');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetCronoanalysi({ id: 2 })).rejects.toThrow(
      'Erro ao buscar cronoanálise'
    );
    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/2');
  });
});

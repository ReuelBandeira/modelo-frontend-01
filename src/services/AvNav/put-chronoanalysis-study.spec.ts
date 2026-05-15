import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saveChronoStudy } from './put-chronoanalysis-study';
import { api } from '@/lib/axios';

// Mock do axios
vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('saveChronoStudy', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com a URL e payload corretos', async () => {
    const payload = {
      avnavId: 10,
      status: 2,
    };

    const apiResponse = {
      success: true,
    };

    (api.put as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await saveChronoStudy(payload);

    expect(api.put).toHaveBeenCalledWith(
      '/AvNavStudy/Status/10/2',
      {
        avnavId: 10,
        status: 2,
      }
    );

    expect(result).toEqual(apiResponse);
  });

  it('deve retornar os dados da resposta da API', async () => {
    (api.put as any).mockResolvedValueOnce({
      data: { message: 'Status atualizado com sucesso' },
    });

    const result = await saveChronoStudy({
      avnavId: 1,
      status: 1,
    });

    expect(result).toEqual({
      message: 'Status atualizado com sucesso',
    });
  });

  it('deve lançar erro quando a API falhar', async () => {
    const error = new Error('Erro ao atualizar status');

    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      saveChronoStudy({
        avnavId: 5,
        status: 3,
      })
    ).rejects.toThrow('Erro ao atualizar status');

    expect(api.put).toHaveBeenCalledTimes(1);
  });
});

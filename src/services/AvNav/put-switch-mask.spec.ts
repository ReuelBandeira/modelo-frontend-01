import { describe, it, expect, vi, beforeEach } from 'vitest';
import { updateMask } from './put-switch-mask';
import { api } from '@/lib/axios';

// Mock do axios
vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('updateMask', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com a URL, body e params corretos', async () => {
    const payload = {
      avnavId: 123,
      maskType: 2,
    };

    const apiResponse = {
      success: true,
    };

    (api.put as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await updateMask(payload);

    expect(api.put).toHaveBeenCalledWith(
      '/AvNavStudy/switch-mask',
      {
        avnavId: 123,
        maskType: 2,
      },
      {
        params: {
          avnavId: 123,
          maskType: 2,
        },
      }
    );

    expect(result).toEqual(apiResponse);
  });

  it('deve retornar os dados vindos da API', async () => {
    const responseData = {
      avnavId: 10,
      maskType: 1,
    };

    (api.put as any).mockResolvedValueOnce({
      data: responseData,
    });

    const result = await updateMask({
      avnavId: 10,
      maskType: 1,
    });

    expect(result).toEqual(responseData);
  });

  it('deve lançar erro quando a API falhar', async () => {
    const error = new Error('Erro ao atualizar máscara');

    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      updateMask({
        avnavId: 99,
        maskType: 3,
      })
    ).rejects.toThrow('Erro ao atualizar máscara');

    expect(api.put).toHaveBeenCalledTimes(1);
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { putCollection } from './put-collection';
import { api } from '@/lib/axios';
import { mockResponseRequestResponse } from '@/test-utils/mocks/RequestResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('putCollection service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve fazer a requisição PUT corretamente e retornar os dados esperados', async () => {
    (api.put as any).mockResolvedValueOnce({
      data: mockResponseRequestResponse,
    });

    const response = await putCollection({
      cronId: 1,
      cronUserId: 10,
      cronDeadLine: '2025-08-10',
    });

    expect(api.put).toHaveBeenCalledWith('/CronoanalysisRequest/collect/1', {
      cronUserId: 10,
      cronDeadLine: '2025-08-10',
    });

    expect(response).toEqual(mockResponseRequestResponse);
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao atualizar');
    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      putCollection({
        cronId: 2,
        cronUserId: 15,
        cronDeadLine: '2025-08-15',
      })
    ).rejects.toThrow('Erro ao atualizar');
  });
});

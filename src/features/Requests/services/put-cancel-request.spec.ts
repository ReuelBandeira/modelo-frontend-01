// tests/services/putCancelRequest.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { putCancelRequest } from './put-cancel-request';
import { api } from '@/lib/axios';
import { mockResponsePutCancelRequestContent } from '@/test-utils/mocks/PutCancelRequestContent';

vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('putCancelRequest service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve cancelar a requisição e retornar os dados corretamente', async () => {
    (api.put as any).mockResolvedValueOnce({
      data: mockResponsePutCancelRequestContent,
    });

    const result = await putCancelRequest({
      cronId: 1,
      cronDescription: 'Cancelado por teste',
    });

    expect(api.put).toHaveBeenCalledWith(
      '/CronoanalysisRequest/cancelled?id=1',
      {
        cronStudyDescription: 'Cancelado por teste',
      }
    );

    expect(result).toEqual(mockResponsePutCancelRequestContent);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro ao cancelar requisição');
    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      putCancelRequest({
        cronId: 2,
        cronDescription: 'Erro simulado',
      })
    ).rejects.toThrow('Erro ao cancelar requisição');

    expect(api.put).toHaveBeenCalledWith(
      '/CronoanalysisRequest/cancelled?id=2',
      {
        cronStudyDescription: 'Erro simulado',
      }
    );
  });
});

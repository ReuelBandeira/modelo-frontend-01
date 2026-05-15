import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { updateActionStudyChronoanaly } from '@/services/AvNav/patch-avnav-actions';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    patch: vi.fn(),
  },
}));

describe('updateActionStudyChronoanaly service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar o endpoint corretamente e retornar os dados', async () => {
    const mockResponse = {
      success: true,
    };

    (api.patch as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const payload = {
      id: 10,
      responsibleId: 5,
      deadLine: '2025-02-01',
      description: 'Descrição atualizada',
    };

    const result = await updateActionStudyChronoanaly(payload);

    expect(api.patch).toHaveBeenCalledWith(
      '/AvNavAction',
      {
        responsibleId: 5,
        deadLine: '2025-02-01',
        description: 'Descrição atualizada',
      },
      {
        params: { id: 10 },
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve propagar erro quando a API falhar', async () => {
    (api.patch as Mock).mockRejectedValue(
      new Error('Erro ao atualizar ação')
    );

    await expect(
      updateActionStudyChronoanaly({
        id: 10,
        responsibleId: 5,
        deadLine: '2025-02-01',
        description: 'Teste',
      })
    ).rejects.toThrow('Erro ao atualizar ação');
  });
});

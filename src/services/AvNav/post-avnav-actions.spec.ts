import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { saveActionStudyChronoanaly } from '@/services/AvNav/post-avnav-actions';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn(),
  },
}));

describe('saveActionStudyChronoanaly service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar o endpoint corretamente e retornar os dados', async () => {
    const mockResponse = {
      id: 1,
      success: true,
    };

    (api.post as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const payload = {
      studyItemId: 10,
      description: 'Nova ação',
      responsibleId: 5,
      deadLine: '2025-02-10',
    };

    const result = await saveActionStudyChronoanaly(payload);

    expect(api.post).toHaveBeenCalledWith(
      '/AvNavAction',
      {
        studyItemId: 10,
        description: 'Nova ação',
        responsibleId: 5,
        deadLine: '2025-02-10',
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve propagar erro quando a API falhar', async () => {
    (api.post as Mock).mockRejectedValue(
      new Error('Erro ao salvar ação')
    );

    await expect(
      saveActionStudyChronoanaly({
        studyItemId: 10,
        description: 'Erro',
        responsibleId: 1,
        deadLine: '2025-02-10',
      })
    ).rejects.toThrow('Erro ao salvar ação');
  });
});

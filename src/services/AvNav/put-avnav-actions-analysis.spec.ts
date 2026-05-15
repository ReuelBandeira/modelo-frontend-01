import { describe, it, expect, vi, beforeEach } from 'vitest';
import { updateActionStudyChronoanaly } from './put-avnav-actions-analysis';
import { api } from '@/lib/axios';

// Mock do axios
vi.mock('@/lib/axios', () => ({
  api: {
    patch: vi.fn(),
  },
}));

describe('updateActionStudyChronoanaly', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com endpoint, payload e params corretos', async () => {
    const payload = {
      id: 1,
      studyItemId: 10,
      description: 'Descrição atualizada',
      responsibleId: 5,
      deadLine: '2026-02-10',
      createdAt: '2026-01-01',
      updatedAt: '2026-01-05',
      deletedAt: null,
    };

    const apiResponse = {
      success: true,
    };

    (api.patch as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await updateActionStudyChronoanaly(payload);

    expect(api.patch).toHaveBeenCalledWith(
      '/AvNavAction',
      {
        id: 1,
        studyItemId: 10,
        description: 'Descrição atualizada',
        responsibleId: 5,
        deadLine: '2026-02-10',
        createdAt: '2026-01-01',
        updatedAt: '2026-01-05',
        deletedAt: null,
      },
      {
        params: { id: 1 },
      }
    );

    expect(result).toEqual(apiResponse);
  });

  it('deve funcionar mesmo sem campos opcionais', async () => {
    const payload = {
      id: 2,
      studyItemId: 20,
      description: 'Sem campos opcionais',
      responsibleId: 3,
      deadLine: '2026-03-01',
    };

    (api.patch as any).mockResolvedValueOnce({
      data: { success: true },
    });

    const result = await updateActionStudyChronoanaly(payload);

    expect(api.patch).toHaveBeenCalledWith(
      '/AvNavAction',
      {
        id: 2,
        studyItemId: 20,
        description: 'Sem campos opcionais',
        responsibleId: 3,
        deadLine: '2026-03-01',
        createdAt: undefined,
        updatedAt: undefined,
        deletedAt: undefined,
      },
      {
        params: { id: 2 },
      }
    );

    expect(result).toEqual({ success: true });
  });

  it('deve lançar erro quando a API falhar', async () => {
    const payload = {
      id: 3,
      studyItemId: 30,
      description: 'Erro na atualização',
      responsibleId: 7,
      deadLine: '2026-04-01',
    };

    const error = new Error('Erro ao atualizar ação');

    (api.patch as any).mockRejectedValueOnce(error);

    await expect(updateActionStudyChronoanaly(payload)).rejects.toThrow(
      'Erro ao atualizar ação'
    );

    expect(api.patch).toHaveBeenCalledTimes(1);
  });
});

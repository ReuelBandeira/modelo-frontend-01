import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { saveCronoanalysisRecollect } from '@/services/AvNav/post-chronoanalysis-recollect';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn(),
  },
}));

describe('saveCronoanalysisRecollect service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar o endpoint corretamente e retornar os dados', async () => {
    const mockResponse = {
      id: 123,
      success: true,
    };

    (api.post as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const payload = {
      userId: 1,
      description: 'Recolher cronoanálise',
      deadLine: '2025-02-20',
      workstations: [10, 20, 30],
      studyReview:3,
      idOrigin: 5,
      owner: 2,
    };

    const result = await saveCronoanalysisRecollect(payload);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/Recollect',
      {
        userId: 1,
        description: 'Recolher cronoanálise',
        deadLine: '2025-02-20',
        workstations: [10, 20, 30],
        studyReview:3,
        idOrigin: 5,
        owner: 2,
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve funcionar mesmo sem o campo opcional owner', async () => {
    const mockResponse = { success: true };

    (api.post as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await saveCronoanalysisRecollect({
      userId: 1,
      description: 'Sem owner',
      deadLine: '2025-02-20',
      workstations: [1, 2],
      studyReview:3,
      idOrigin: 3,
    });

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/Recollect',
      {
        userId: 1,
        description: 'Sem owner',
        deadLine: '2025-02-20',
        workstations: [1, 2],
        studyReview:3,
        idOrigin: 3,
        owner: undefined,
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve propagar erro quando a API falhar', async () => {
    (api.post as Mock).mockRejectedValue(
      new Error('Erro ao salvar recolhimento')
    );

    await expect(
      saveCronoanalysisRecollect({
        userId: 1,
        description: 'Erro',
        deadLine: '2025-02-20',
        workstations: [1],
        idOrigin: 2,
        studyReview:3
      })
    ).rejects.toThrow('Erro ao salvar recolhimento');
  });
});

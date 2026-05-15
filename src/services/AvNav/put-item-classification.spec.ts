import { describe, it, expect, vi, beforeEach } from 'vitest';
import { updateChronoanalysisStudyItem } from './put-item-classification';
import { api } from '@lib/axios';

// Mock do axios
vi.mock('@lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('updateChronoanalysisStudyItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com URL, params e payload corretos', async () => {
    const payload = {
      id: 10,
      studyId: 1,
      typeOperation: 'OPERAÇÃO',
      classification: 2,
      workArea: 3,
      description: 'Descrição teste',
      startTime: '08:00',
      endTime: '08:10',
      totalTime: '00:10',
    };

    const apiResponse = { success: true };

    (api.put as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await updateChronoanalysisStudyItem(payload);

    expect(api.put).toHaveBeenCalledWith(
      '/AvNavOperation',
      {
        studyId: 1,
        typeOperation: 'OPERAÇÃO',
        classification: 2,
        workArea: 3,
        description: 'Descrição teste',
        startTime: '08:00',
        endTime: '08:10',
        totalTime: '00:10',
      },
      {
        params: { id: 10 },
      }
    );

    expect(result).toEqual(apiResponse);
  });

  it('deve retornar os dados da resposta da API', async () => {
    const responseData = {
      id: 10,
      updated: true,
    };

    (api.put as any).mockResolvedValueOnce({
      data: responseData,
    });

    const result = await updateChronoanalysisStudyItem({
      id: 10,
      studyId: 1,
      typeOperation: 'TESTE',
      classification: 1,
      workArea: 1,
      description: 'Teste',
      startTime: '09:00',
      endTime: '09:05',
      totalTime: '00:05',
    });

    expect(result).toEqual(responseData);
  });

  it('deve lançar erro quando a API falhar', async () => {
    const error = new Error('Erro ao atualizar item');

    (api.put as any).mockRejectedValueOnce(error);

    await expect(
      updateChronoanalysisStudyItem({
        id: 5,
        studyId: 2,
        typeOperation: 'ERRO',
        classification: 3,
        workArea: 2,
        description: 'Falha',
        startTime: '10:00',
        endTime: '10:20',
        totalTime: '00:20',
      })
    ).rejects.toThrow('Erro ao atualizar item');

    expect(api.put).toHaveBeenCalledTimes(1);
  });
});

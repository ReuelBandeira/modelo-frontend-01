import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saveChronoanalysisStudyItem } from './post-item-classification';
import { api } from '@lib/axios';

// Mock do axios
vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn(),
  },
}));

describe('saveChronoanalysisStudyItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com a URL e payload corretos', async () => {
    const payload = {
      studyId: 1,
      typeOperation: 'Manual',
      classification: 2,
      workArea: 3,
      description: 'Descrição da operação',
      startTime: '08:00',
      endTime: '08:30',
      totalTime: '00:30',
    };

    const apiResponse = {
      id: 123,
      ...payload,
    };

    (api.post as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await saveChronoanalysisStudyItem(payload);

    expect(api.post).toHaveBeenCalledWith('/AvNavOperation', {
      studyId: 1,
      typeOperation: 'Manual',
      classification: 2,
      workArea: 3,
      description: 'Descrição da operação',
      startTime: '08:00',
      endTime: '08:30',
      totalTime: '00:30',
    });

    expect(result).toEqual(apiResponse);
  });

  it('deve lançar erro quando a API retornar erro', async () => {
    const payload = {
      studyId: 10,
      typeOperation: 'Automática',
      classification: 1,
      workArea: 4,
      description: 'Teste de erro',
      startTime: '09:00',
      endTime: '09:10',
      totalTime: '00:10',
    };

    const error = new Error('Erro interno');

    (api.post as any).mockRejectedValueOnce(error);

    await expect(
      saveChronoanalysisStudyItem(payload)
    ).rejects.toThrow('Erro interno');

    expect(api.post).toHaveBeenCalledTimes(1);
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { api } from '@/lib/axios';
import { IClassificationListItem } from '@/interfaces/AvNav/IClassificationListItem';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetChronoanalysisStudyItem service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockItem: IClassificationListItem = {
    id: 1,
    studyId: 10,
    workZone: 'Zona A',
    operationType: 'Manual',
    typeOperation: 'Corte',
    classification: 1,
    workArea: 2,
    description: 'Operação de corte',
    startTimeFormatted: '00:00:10',
    endTimeFormatted: '00:00:40',
    totalTimeFormatted: '00:00:30',
    startTime: '2025-01-01T10:00:10Z',
    endTime: '2025-01-01T10:00:40Z',
    totalTime: '30',
    createdAt: '2025-01-01T10:00:00Z',
    updatedAt: null,
    deletedAt: null,
    chronoanalysisStudyModel: null,
  };

  it('deve montar a URL corretamente com todos os parâmetros e retornar os dados', async () => {
    (api.get as any).mockResolvedValue({
      data: [mockItem],
    });

    const result = await GetChronoanalysisStudyItem({
      studyId: 10,
      page: 1,
      limit: 20,
      actions: true,
      pagination: true,
      sortOrder: 'asc',
      orderBy: 'description',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavOperation?StudyId=10&Actions=true&Pagination=true&SortOrder=asc&OrderBy=description',
      {
        headers: {
          'X-Page-Number': '1',
          'X-Page-Size': 20,
        },
      }
    );

    expect(result).toEqual([mockItem]);
  });

  it('deve chamar a API apenas com StudyId quando parâmetros opcionais não forem informados', async () => {
    (api.get as any).mockResolvedValue({
      data: [mockItem],
    });

    const result = await GetChronoanalysisStudyItem({
      studyId: 10,
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavOperation?StudyId=10',
      {
        headers: {
          'X-Page-Number': '1',
          'X-Page-Size': undefined,
        },
      }
    );

    expect(result).toEqual([mockItem]);
  });

  it('deve retornar null e logar erro quando studyId não for informado', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = await GetChronoanalysisStudyItem({
      studyId: undefined as any,
    });

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  it('deve retornar null quando a API lançar erro', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    (api.get as any).mockRejectedValue(new Error('Erro de API'));

    const result = await GetChronoanalysisStudyItem({
      studyId: 10,
    });

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});

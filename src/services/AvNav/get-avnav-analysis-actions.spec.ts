import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import {
  GetActionStudyChronoanaly,
  IActionStudyChronoanaly,
} from './get-avnav-analysis-actions';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: IActionStudyChronoanaly[] }>,
  },
}));

describe('GetActionStudyChronoanaly service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a primeira ação quando studyItemId for informado', async () => {
    const mockResponse: IActionStudyChronoanaly[] = [
      {
        id: 1,
        studyItemId: 10,
        description: 'Ação corretiva',
        responsibleId: 5,
        deadLine: '2026-02-01',
        createdAt: '2026-01-01',
        updatedAt: null,
        deletedAt: null,
      },
    ];

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetActionStudyChronoanaly({ studyItemId: 10 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavAction?studyItemId=10'
    );

    expect(result).toEqual(mockResponse[0]);
  });

  it('deve retornar null quando studyItemId não for informado', async () => {
    const result = await GetActionStudyChronoanaly({});

    expect(api.get).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('deve retornar null quando ocorrer erro na requisição', async () => {
    (api.get as Mock).mockRejectedValue(new Error('Erro de API'));

    const result = await GetActionStudyChronoanaly({ studyItemId: 10 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavAction?studyItemId=10'
    );

    expect(result).toBeNull();
  });
});

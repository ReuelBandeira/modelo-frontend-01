import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { deleteChronoanalysisStudyItem } from './del-item-classification';
import { api } from '@lib/axios';

// Mock do api.delete
vi.mock('@lib/axios', () => ({
  api: {
    delete: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('deleteChronoanalysisStudyItem service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve deletar o item do estudo de cronoanálise e retornar o response.data', async () => {
    const mockResponse = {
      success: true,
      message: 'Item removido com sucesso',
    };

    (api.delete as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteChronoanalysisStudyItem({ id: 789 });

    expect(api.delete).toHaveBeenCalledWith(
      '/AvNavOperation/delete?id=789'
    );

    expect(result).toEqual(mockResponse);
  });
});

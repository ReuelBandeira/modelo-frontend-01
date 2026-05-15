import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { deleteActionStudyChronoanaly } from './del-avnav-action-analysis';
import { api } from '@lib/axios';

// Mock do api.delete
vi.mock('@lib/axios', () => ({
  api: {
    delete: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('deleteActionStudyChronoanaly service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve deletar a ação do estudo de cronoanálise e retornar o response.data', async () => {
    const mockResponse = {
      success: true,
      message: 'Ação removida com sucesso',
    };

    (api.delete as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteActionStudyChronoanaly({ id: 123 });

    expect(api.delete).toHaveBeenCalledWith(
      '/AvNavAction/delete?id=123'
    );

    expect(result).toEqual(mockResponse);
  });
});

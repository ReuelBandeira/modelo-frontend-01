import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { deleteVideo } from './del-video';
import { api } from '@lib/axios';

// Mock do api.delete
vi.mock('@lib/axios', () => ({
  api: {
    delete: vi.fn() as unknown as (
      url: string,
      config?: { params?: Record<string, number> }
    ) => Promise<{ data: any }>,
  },
}));

describe('deleteVideo service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve deletar o vídeo e retornar o response.data', async () => {
    const mockResponse = {
      success: true,
      message: 'Vídeo removido com sucesso',
    };

    (api.delete as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteVideo({ avnavId: 555 });

    expect(api.delete).toHaveBeenCalledWith(
      '/AvNavStudy/delete',
      {
        params: {
          avnavId: 555,
        },
      }
    );

    expect(result).toEqual(mockResponse);
  });
});

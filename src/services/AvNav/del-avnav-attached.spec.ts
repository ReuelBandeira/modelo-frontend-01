import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { deleteActionAttached } from './del-avnav-attached';
import { api } from '@lib/axios';

// Mock do api.delete
vi.mock('@lib/axios', () => ({
  api: {
    delete: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('deleteActionAttached service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve deletar o anexo da ação e retornar o response.data', async () => {
    const mockResponse = {
      success: true,
      message: 'Anexo removido com sucesso',
    };

    (api.delete as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteActionAttached({ actionId: 456 });

    expect(api.delete).toHaveBeenCalledWith(
      '/AvNavAction/delete/attached?actionId=456'
    );

    expect(result).toEqual(mockResponse);
  });
});

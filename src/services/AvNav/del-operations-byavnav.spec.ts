import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { deleteOperationByAvnav } from './del-operations-byavnav';
import { api } from '@lib/axios';

// Mock do api.delete
vi.mock('@lib/axios', () => ({
  api: {
    delete: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('deleteOperationByAvnav service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve deletar as operações pelo AvNav e retornar o response.data', async () => {
    const mockResponse = {
      success: true,
      message: 'Operações removidas com sucesso',
    };

    (api.delete as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await deleteOperationByAvnav({ Avnavid: 321 });

    expect(api.delete).toHaveBeenCalledWith(
      '/AvNavStudy/operations/321'
    );

    expect(result).toEqual(mockResponse);
  });
});

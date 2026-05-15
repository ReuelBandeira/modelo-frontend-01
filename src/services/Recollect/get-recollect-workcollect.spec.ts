import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetWorkCollect } from './get-recollect-workcollect';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('GetWorkCollect service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados de coleta do work', async () => {
    const mockResponse = {
      workId: 99,
      collected: true,
      message: 'Work coletado com sucesso',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetWorkCollect({ cronId: 99 });

    expect(api.get).toHaveBeenCalledWith(
      '/WorkInstruction/99/work-collect'
    );

    expect(result).toEqual(mockResponse);
  });
});

import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetCronRecollect } from './get-cronRecollect';
import { api } from '@/lib/axios';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('GetCronRecollect service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do recolhimento do crono', async () => {
    const mockResponse = {
      id: 123,
      status: 'SUCCESS',
      message: 'Recollect realizado com sucesso',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetCronRecollect({ cronId: 123 });

    expect(api.get).toHaveBeenCalledWith(
      'CronoanalysisRequest/Recollect/123'
    );

    expect(result).toEqual(mockResponse);
  });
});

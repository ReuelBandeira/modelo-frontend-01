import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetCronReview } from './get-cronReview-workcollect';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('GetCronReview service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados da revisão do crono', async () => {
    const mockResponse = {
      id: 456,
      status: 'APPROVED',
      reviewer: 'John Doe',
      message: 'Estudo validado com sucesso',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetCronReview({ cronId: 456 });

    expect(api.get).toHaveBeenCalledWith(
      'CronoanalysisRequest/Validate/Study/456'
    );

    expect(result).toEqual(mockResponse);
  });
});

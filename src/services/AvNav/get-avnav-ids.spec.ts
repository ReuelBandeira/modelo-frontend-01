import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetAvnavIds, AvnavResponse } from './get-avnav-ids';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: AvnavResponse }>,
  },
}));

describe('GetAvnavIds service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do AvNav quando cronId e workId forem informados', async () => {
    const mockResponse: AvnavResponse = {
      id: 1,
      videoUrl: 'https://example.com/video.mp4',
      fileName: 'video.mp4',
      cronId: 10,
      workId: 20,
      status: 1,
      step: 2,
      maskType: 0,
      createdAt: '2026-01-01T10:00:00Z',
      updatedAt: null,
      deletedAt: null,
      cronoanalysisRequest: {},
      workInstruction: {},
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetAvnavIds({ cronId: 10, workId: 20 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/10/20'
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro de API');

    (api.get as Mock).mockRejectedValue(error);

    await expect(
      GetAvnavIds({ cronId: 10, workId: 20 })
    ).rejects.toThrow('Erro de API');

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/10/20'
    );
  });
});

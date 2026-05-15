import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetActionStudyAttached } from './get-avnav-action-attached';
import { api } from '@/lib/axios';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: any }>,
  },
}));

describe('GetActionStudyAttached service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os anexos da ação do estudo', async () => {
    const mockResponse = {
      id: 10,
      fileName: 'video.mp4',
      url: 'https://example.com/video.mp4',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetActionStudyAttached<typeof mockResponse>(10);

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavAction/attached-url/10'
    );

    expect(result).toEqual(mockResponse);
  });
});

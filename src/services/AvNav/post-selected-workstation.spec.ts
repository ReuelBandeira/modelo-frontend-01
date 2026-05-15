import { describe, it, expect, vi, beforeEach } from 'vitest';
import { selectedPost } from './post-selected-workstation';
import { api } from '@lib/axios';

// Mock do axios
vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn(),
  },
}));

describe('selectedPost', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve chamar a API com a URL e payload corretos', async () => {
    const payload = {
      videoUrl: 'https://s3.amazonaws.com/video.mp4',
      fileName: 'video.mp4',
      cronId: 10,
      workId: 20,
      step: 0,
    };

    const apiResponse = {
      id: 1,
      ...payload,
    };

    (api.post as any).mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await selectedPost(payload);

    expect(api.post).toHaveBeenCalledWith('/AvNavStudy', {
      videoUrl: 'https://s3.amazonaws.com/video.mp4',
      fileName: 'video.mp4',
      cronId: 10,
      workId: 20,
      step: 0,
    });

    expect(result).toEqual(apiResponse);
  });

  it('deve lançar erro quando a API retornar erro', async () => {
    const payload = {
      videoUrl: 'https://s3.amazonaws.com/video-error.mp4',
      fileName: 'video-error.mp4',
      cronId: 99,
      workId: 88,
      step: 1,
    };

    const error = new Error('Erro ao salvar estudo');

    (api.post as any).mockRejectedValueOnce(error);

    await expect(selectedPost(payload)).rejects.toThrow(
      'Erro ao salvar estudo'
    );

    expect(api.post).toHaveBeenCalledTimes(1);
  });
});

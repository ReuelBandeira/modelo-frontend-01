import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import {
  GetVideoUrl,
  GetAttachedUrl,
  uploadVideo,
} from '@/services/AvNav/patch-upload-video';
import { api } from '@lib/axios';
import { UploadVideoResponse } from '@/interfaces/AvNav/IUploadVideo';

vi.mock('@lib/axios', () => ({
  api: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('GetVideoUrl service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a url do vídeo quando id for informado', async () => {
    (api.get as Mock).mockResolvedValue({
      data: { url: 'https://s3.amazonaws.com/video.mp4' },
    });

    const result = await GetVideoUrl({ id: 10 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/video-url/10'
    );

    expect(result).toEqual({
      url: 'https://s3.amazonaws.com/video.mp4',
    });
  });

  it('deve retornar null quando id não for informado', async () => {
    const result = await GetVideoUrl({ id: undefined as any });

    expect(result).toBeNull();
    expect(api.get).not.toHaveBeenCalled();
  });

  it('deve retornar null quando a API lançar erro', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (api.get as Mock).mockRejectedValue(new Error('Erro'));

    const result = await GetVideoUrl({ id: 10 });

    expect(result).toBeNull();
  });
});

describe('GetAttachedUrl service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar a url do anexo corretamente', async () => {
    (api.get as Mock).mockResolvedValue({
      data: 'https://s3.amazonaws.com/attached.pdf',
    });

    const result = await GetAttachedUrl({
      id: 5,
      contentType: 'application/pdf',
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavAction/attached-url/5?uploadMode=true&contentType=application/pdf'
    );

    expect(result).toBe(
      'https://s3.amazonaws.com/attached.pdf'
    );
  });

  it('deve retornar null quando id não for informado', async () => {
    const result = await GetAttachedUrl({
      id: undefined as any,
      contentType: 'application/pdf',
    });

    expect(result).toBeNull();
    expect(api.get).not.toHaveBeenCalled();
  });

  it('deve retornar null quando a API lançar erro', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    (api.get as Mock).mockRejectedValue(new Error('Erro'));

    const result = await GetAttachedUrl({
      id: 5,
      contentType: 'application/pdf',
    });

    expect(result).toBeNull();
  });
});

describe('uploadVideo service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve apenas atualizar os dados quando não houver arquivo', async () => {
    const mockResponse: UploadVideoResponse = {
      success: true,
    } as any;

    (api.patch as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await uploadVideo({
      avnavId: 10,
      maskType: 2,
      totalTime: 120,
    });

    expect(api.patch).toHaveBeenCalledWith(
      '/AvNavStudy/10',
      {
        maskType: 2,
        totalTime: 120,
        filename: 'teste.mp4',
      }
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve buscar a URL do vídeo quando file for informado', async () => {
    const file = new File(['video'], 'video.mp4', {
      type: 'video/mp4',
    });

    (api.get as Mock).mockResolvedValueOnce({
      data: { url: 'https://s3.amazonaws.com/video.mp4' },
    });

    (api.patch as Mock).mockResolvedValue({
      data: { success: true },
    });

    const result = await uploadVideo({
      avnavId: 20,
      maskType: 1,
      totalTime: 300,
      file,
    });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/video-url/20'
    );

    expect(api.patch).toHaveBeenCalledWith(
      '/AvNavStudy/20',
      {
        maskType: 1,
        totalTime: 300,
        filename: 'teste.mp4',
      }
    );

    expect(result).toEqual({ success: true });
  });

  it('deve lançar erro quando a URL do vídeo for null', async () => {
    (api.get as Mock).mockResolvedValue({
      data: null,
    });

    await expect(
      uploadVideo({
        avnavId: 30,
        maskType: 1,
        totalTime: 100,
        file: new File(['x'], 'x.mp4'),
      })
    ).rejects.toThrow('Video URL is null');
  });
});

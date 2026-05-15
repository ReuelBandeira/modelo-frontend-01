import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { completeActionStudyChronoanaly } from '@/services/AvNav/post-avnav-actions-completed';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn(),
  },
}));

describe('completeActionStudyChronoanaly service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar FormData corretamente sem arquivo e retornar os dados', async () => {
    const mockResponse = { success: true };

    (api.post as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await completeActionStudyChronoanaly({
      ActionId: 1,
      AvNavId: 10,
      justification: 'Justificativa teste',
      fileName: 'arquivo.pdf',
    });

    expect(api.post).toHaveBeenCalledTimes(1);

    const [url, body, config] = (api.post as Mock).mock.calls[0];

    expect(url).toBe('/AvNavAction/completed');
    expect(config).toEqual({
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    // valida FormData
    expect(body).toBeInstanceOf(FormData);
    expect(body.get('ActionId')).toBe('1');
    expect(body.get('AvNavId')).toBe('10');
    expect(body.get('justification')).toBe('Justificativa teste');
    expect(body.get('fileName')).toBe('arquivo.pdf');
    expect(body.get('attached')).toBeNull();

    expect(result).toEqual(mockResponse);
  });

  it('deve anexar o arquivo quando "attached" for informado', async () => {
    const mockResponse = { success: true };

    (api.post as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const file = new File(['conteudo'], 'teste.txt', {
      type: 'text/plain',
    });

    const result = await completeActionStudyChronoanaly({
      ActionId: 2,
      AvNavId: 20,
      justification: 'Com anexo',
      fileName: 'teste.txt',
      attached: file,
    });

    const [, body] = (api.post as Mock).mock.calls[0];

    expect(body.get('attached')).toBe(file);
    expect(body.get('fileName')).toBe('teste.txt');

    expect(result).toEqual(mockResponse);
  });

  it('deve propagar erro quando a API falhar', async () => {
    (api.post as Mock).mockRejectedValue(
      new Error('Erro ao concluir ação')
    );

    await expect(
      completeActionStudyChronoanaly({
        ActionId: 3,
        AvNavId: 30,
        justification: 'Erro',
        fileName: 'erro.pdf',
      })
    ).rejects.toThrow('Erro ao concluir ação');
  });
});

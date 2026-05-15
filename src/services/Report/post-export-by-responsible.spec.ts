import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postExportReportByResponsible } from './post-export-by-responsible';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn() as unknown as (
      url: string,
      body: unknown,
      config?: { responseType: string }
    ) => Promise<{ data: Blob }>,
  },
}));

describe('postExportReportByResponsible service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar os dados corretamente e retornar um Blob', async () => {
    const mockBlob = new Blob(['Relatório gerado'], {
      type: 'application/pdf',
    });

    (api.post as Mock).mockResolvedValue({
      data: mockBlob,
    });

    const input = {
      cronStatus: 1,
      cenId: 20,
      cronOwnerId: 5,
      dateStart: '2025-08-01',
      dateEnd: '2025-08-31',
      language: 'en' as const,
    };

    const result = await postExportReportByResponsible(input);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/export/ByResponsaible',
      input,
      { responseType: 'blob' }
    );

    expect(result).toBeInstanceOf(Blob);
    expect(result).toEqual(mockBlob);
  });
});

import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postExportReportByBU } from './post-export-by-bu';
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

describe('postExportReportByBU service', () => {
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
      busId: 10,
      cenId: 20,
      dateStart: '2025-08-01',
      dateEnd: '2025-08-31',
      language: 'pt' as const,
    };

    const result = await postExportReportByBU(input);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/export/ByBU',
      input,
      { responseType: 'blob' }
    );

    expect(result).toBeInstanceOf(Blob);
    expect(result).toEqual(mockBlob);
  });
});

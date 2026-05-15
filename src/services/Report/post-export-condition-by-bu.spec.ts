import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postExportReportConditionByBu } from './post-export-condition-by-bu';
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

describe('postExportReportConditionByBu service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar os parâmetros corretos e retornar um Blob', async () => {
    const mockBlob = new Blob(['relatório condicionado'], {
      type: 'application/pdf',
    });

    (api.post as Mock).mockResolvedValue({ data: mockBlob });

    const input = {
      busId: 10,
      cenId: 20,
      dateStart: '2025-08-01',
      dateEnd: '2025-08-31',
      language: 'pt' as const,
    };

    const result = await postExportReportConditionByBu(input);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/export/ConditionByBU',
      input,
      { responseType: 'blob' }
    );

    expect(result).toBeInstanceOf(Blob);
    expect(result).toEqual(mockBlob);
  });
});

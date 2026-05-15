import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postExportReportLobByCondition } from './post-export-lob-by-condition';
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

describe('postExportReportLobByCondition service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar os dados corretamente e retornar um Blob', async () => {
    const mockBlob = new Blob(['lob report'], { type: 'application/pdf' });

    (api.post as Mock).mockResolvedValue({ data: mockBlob });

    const input = {
      dataLob: 99,
      cenId: 12,
      dateStart: '2025-08-01',
      dateEnd: '2025-08-15',
      language: 'en' as const,
    };

    const result = await postExportReportLobByCondition(input);

    expect(api.post).toHaveBeenCalledWith(
      '/CronoanalysisRequest/export/LobByCondition',
      input,
      { responseType: 'blob' }
    );

    expect(result).toBeInstanceOf(Blob);
    expect(result).toEqual(mockBlob);
  });
});

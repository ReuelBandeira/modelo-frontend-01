// tests/services/postWorkInstruction.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { postWorkInstruction } from './post-work-instruction';
import { api } from '@lib/axios';
import type { LineTypeResponse } from '@/features/WorkInstructions/types/line-types';
import { mockDataLineTypeResponse } from '@/test-utils/mocks/LineTypeResponse';

vi.mock('@lib/axios', () => ({
  api: {
    post: vi.fn() as unknown as (
      url: string,
      body: unknown
    ) => Promise<{ data: LineTypeResponse[] }>,
  },
}));

describe('postWorkInstruction service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve enviar instrução de trabalho e retornar a resposta da API', async () => {

    (api.post as Mock).mockResolvedValue({ data: mockDataLineTypeResponse });

    const mockPayload = {
      worInsReviewNumber: 1,
      worInsDocNumber: 'DOC123',
      worInsDescription: 'Descrição',
      worInsProductId: 101,
      worInsSecProductsIds: [102, 103],
      worInsLineTypeId: 5,
      worHcMonitor: 1,
      worHcSupport: 2,
      worHcLineSupply: 1,
      worHcAreakit: 0,
      worInsWorkstations: [
        {
          worPosition: 1,
          worActivityId: 'ACT001',
          worDescription: 'Atividade de exemplo',
          workEfficiency: 80,
          workYield: 100,
          worHcLine: 2,
          worFrequency: 3,
        },
      ],
    };

    const result = await postWorkInstruction(mockPayload);

    expect(api.post).toHaveBeenCalledWith(
      '/ConfigWorkInstruction',
      mockPayload
    );
    expect(result).toEqual(mockDataLineTypeResponse);
  });
});

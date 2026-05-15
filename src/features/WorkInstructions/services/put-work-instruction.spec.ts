// tests/services/putWorkInstruction.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { putWorkInstruction } from './put-work-instruction';
import { api } from '@lib/axios';

vi.mock('@lib/axios', () => ({
  api: {
    put: vi.fn() as unknown as (
      url: string,
      body: unknown
    ) => Promise<{ data: any }>,
  },
}));

describe('putWorkInstruction service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve fazer PUT com os dados corretos e retornar a resposta da API', async () => {
    const mockResponse = { success: true };

    (api.put as Mock).mockResolvedValue({ data: mockResponse });

    const mockPayload = {
      id: 42,
      worInsProductId: 101,
      worInsDocNumber: 'DOC999',
      worInsReviewNumber: 3,
      worInsDescription: 'Atualização de instrução',
    };

    const expectedBody = {
      worInsProductId: 101,
      worInsDocNumber: 'DOC999',
      worInsReviewNumber: 3,
      worInsDescription: 'Atualização de instrução',
    };

    const result = await putWorkInstruction(mockPayload);

    expect(api.put).toHaveBeenCalledWith(
      '/ConfigWorkInstruction/42',
      expectedBody
    );
    expect(result).toEqual(mockResponse);
  });
});

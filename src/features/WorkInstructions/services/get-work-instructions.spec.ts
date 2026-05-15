
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { getWorkInstructions } from './get-work-instructions';
import { api } from '@lib/axios';
import type {
  WorkInstructionResponse,
  WorkInstructionContent,
} from '@/features/WorkInstructions/types/work-instruction';
import { mockDataWorkInstructionResponse } from '@/test-utils/mocks/WorkInstructionResponse';

vi.mock('@lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string,
      config: {
        headers?: Record<string, string | number | undefined>;
        params?: Record<string, string | undefined>;
      }
    ) => Promise<{
      data: WorkInstructionResponse[];
      headers: Record<string, string>;
    }>,
  },
}));

describe('getWorkInstructions service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar as instruções de trabalho com dados de paginação', async () => {
    const mockHeaders = {
      'x-total-count': '50',
      'x-page-size': '10',
      'x-current-page': '3',
      'x-total-pages': '5',
    };

    (api.get as Mock).mockResolvedValue({
      data: mockDataWorkInstructionResponse,
      headers: mockHeaders,
    });

    const result = await getWorkInstructions({
      page: 3,
      limit: 10,
      worInsDocNumber: 'ABC123',
      worInsProductCode: 'P123',
      worInsStatus: 'Aprovado',
    });

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction', {
      headers: {
        'X-Page-Number': '3',
        'X-Page-Size': 10,
      },
      params: {
        worInsDocNumber: 'ABC123',
        worInsProductCode: 'P123',
        worInsStatus: 'Aprovado',
      },
    });

    expect(result).toEqual<WorkInstructionContent>({
      data: mockDataWorkInstructionResponse,
      count: 50,
      limit: 10,
      page: 2, // current-page - 1
      pages: 5,
    });
  });
});

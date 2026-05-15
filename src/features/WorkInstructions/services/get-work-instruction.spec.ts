// tests/services/getWorkInstruction.test.ts
import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { getWorkInstruction } from './get-work-instruction';
import { apiSilent } from '@lib/axios';
import type { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';
import { mockResponseWorkInstructionResponse } from '@/test-utils/mocks/WorkInstructionResponse';

// Mock tipado de apiSilent.get
vi.mock('@lib/axios', () => ({
  apiSilent: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: WorkInstructionResponse }>,
  },
}));

describe('getWorkInstruction service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve buscar instrução de trabalho pelo ID e retornar os dados', async () => {
    

    (apiSilent.get as Mock).mockResolvedValue({ data: mockResponseWorkInstructionResponse });

    const result = await getWorkInstruction({ id: 1 });

    expect(apiSilent.get).toHaveBeenCalledWith('/ConfigWorkInstruction/1');
    expect(result).toEqual(mockResponseWorkInstructionResponse);
  });
});

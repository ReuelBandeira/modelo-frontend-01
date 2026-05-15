// tests/services/GetInstructions.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetInstructions } from './get-instructions';
import { api } from '@/lib/axios';
import { mockInstructionsInstructionResponse } from '@/test-utils/mocks/InstructionResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetInstructions service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar as instruções corretamente com o código do produto', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockInstructionsInstructionResponse,
    });

    const result = await GetInstructions({ codProd: 'PROD123' });

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction/product', {
      params: {
        WorInsProductCode: 'PROD123',
      },
    });

    expect(result).toEqual({ data: mockInstructionsInstructionResponse });
  });

  it('deve lançar erro quando a API falhar', async () => {
    const error = new Error('Erro ao buscar instruções');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetInstructions({ codProd: 'FAILPROD' })).rejects.toThrow(
      'Erro ao buscar instruções'
    );

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction/product', {
      params: {
        WorInsProductCode: 'FAILPROD',
      },
    });
  });
});

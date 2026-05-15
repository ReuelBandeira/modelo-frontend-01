import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetInstruction } from './get-instruction';
import { api } from '@/lib/axios';
import { mockInstructionInstructionResponse } from '@/test-utils/mocks/InstructionResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn(),
  },
}));

describe('GetInstruction service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados da instrução corretamente', async () => {
    (api.get as any).mockResolvedValueOnce({
      data: mockInstructionInstructionResponse,
    });

    const result = await GetInstruction({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction/1');
    expect(result).toEqual(mockInstructionInstructionResponse);
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao buscar instrução');
    (api.get as any).mockRejectedValueOnce(error);

    await expect(GetInstruction({ id: 2 })).rejects.toThrow(
      'Erro ao buscar instrução'
    );

    expect(api.get).toHaveBeenCalledWith('/ConfigWorkInstruction/2');
  });
});

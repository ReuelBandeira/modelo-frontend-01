// tests/services/putObsolete.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { putObsolete } from './put-cronoanalysis';
import { api } from '@/lib/axios';
import { mockResponseRequestResponse } from '@/test-utils/mocks/RequestResponse';

vi.mock('@/lib/axios', () => ({
  api: {
    put: vi.fn(),
  },
}));

describe('putObsolete service', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve fazer a requisição PUT e retornar os dados corretamente', async () => {
    (api.put as any).mockResolvedValueOnce({ data: mockResponseRequestResponse });

    const response = await putObsolete({ id: 1 });

    expect(api.put).toHaveBeenCalledWith('/CronoanalysisRequest/obsolete/1');
    expect(response).toEqual(mockResponseRequestResponse);
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao marcar como obsoleto');
    (api.put as any).mockRejectedValueOnce(error);

    await expect(putObsolete({ id: 2 })).rejects.toThrow(
      'Erro ao marcar como obsoleto'
    );

    expect(api.put).toHaveBeenCalledWith('/CronoanalysisRequest/obsolete/2');
  });
});


import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCollectExists } from './collect-exists';
import { apiSilent } from '@/lib/axios';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn(),
  },
}));

describe('GetCollectExists service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar true quando a coleta existir', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({ data: true });

    const result = await GetCollectExists({ id: 1 });

    expect(apiSilent.get).toHaveBeenCalledWith('/CronoanalysisRequest/Exist/1');
    expect(result).toBe(true);
  });

  it('deve retornar false quando a coleta não existir', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({ data: false });

    const result = await GetCollectExists({ id: 2 });

    expect(apiSilent.get).toHaveBeenCalledWith('/CronoanalysisRequest/Exist/2');
    expect(result).toBe(false);
  });

  it('deve lançar erro quando a requisição falhar', async () => {
    const error = new Error('Erro de rede');
    (apiSilent.get as any).mockRejectedValueOnce(error);

    await expect(GetCollectExists({ id: 3 })).rejects.toThrow('Erro de rede');
    expect(apiSilent.get).toHaveBeenCalledWith('/CronoanalysisRequest/Exist/3');
  });
});

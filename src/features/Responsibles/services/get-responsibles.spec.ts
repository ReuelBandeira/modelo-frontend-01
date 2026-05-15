// tests/services/GetResponsibles.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetResponsibles } from './get-responsibles';
import { apiSilent } from '@/lib/axios';
import { mockResponsiblesResponsibleResponse } from '@/test-utils/mocks/ResponsibleResponse';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn(),
  },
}));

describe('GetResponsibles service', () => {
  const mockHeaders = {
    'x-total-count': '25',
    'x-page-size': '10',
    'x-current-page': '3',
    'x-total-pages': '3',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os responsáveis e paginação corretamente', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({
      data: mockResponsiblesResponsibleResponse,
      headers: mockHeaders,
    });

    const result = await GetResponsibles({
      page: 3,
      limit: 10,
      name: 'João',
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/UserKeycloak', {
      params: { keyUseName: 'João' },
      headers: {
        'X-Page-Number': '3',
        'X-Page-Size': 10,
      },
    });

    expect(result).toEqual({
      data: mockResponsiblesResponsibleResponse,
      count: 25,
      limit: 10,
      page: 2, // 3 - 1
      pages: 3,
    });
  });

  it('deve usar page = 1 quando não for fornecido', async () => {
    (apiSilent.get as any).mockResolvedValueOnce({
      data: mockResponsiblesResponsibleResponse,
      headers: mockHeaders,
    });

    await GetResponsibles({
      page: undefined,
      limit: 15,
      name: 'Maria',
    });

    expect(apiSilent.get).toHaveBeenCalledWith('/UserKeycloak', {
      params: { keyUseName: 'Maria' },
      headers: {
        'X-Page-Number': '1',
        'X-Page-Size': 15,
      },
    });
  });

  it('deve lançar erro se a requisição falhar', async () => {
    const error = new Error('Erro ao buscar responsáveis');
    (apiSilent.get as any).mockRejectedValueOnce(error);

    await expect(
      GetResponsibles({
        page: 2,
        limit: 5,
        name: 'ErroTeste',
      })
    ).rejects.toThrow('Erro ao buscar responsáveis');

    expect(apiSilent.get).toHaveBeenCalledWith(
      '/UserKeycloak',
      expect.any(Object)
    );
  });
});

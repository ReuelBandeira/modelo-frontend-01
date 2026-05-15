import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetWorkstation } from '@/services/AvNav/get-workstations';
import { apiSilent } from '@/lib/axios';
import { IWorkstationAvnav } from '@/interfaces/AvNav/IWorkstations';

vi.mock('@/lib/axios', () => ({
  apiSilent: {
    get: vi.fn(),
  },
}));

describe('GetWorkstation service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve buscar as workstations pelo cronId e retornar os dados', async () => {
    const mockResponse: IWorkstationAvnav[] = [
      {
        id: 1,
        workId: 10,
        name: 'Posto de Trabalho 01',
        lob: 2,
        amplitude: 100,
        standardTime: 80,
        bottleneck: {
          id: 99,
          name: 'Gargalo Principal',
          standardTime: 120,
          amplitude: 150,
        },
        isAvnav: {
          id: 5,
          workId: 10,
          cronId: 123,
          status: 1,
          maskType: 2,
          createdAt: '2025-01-01T10:00:00Z',
          update: null,
        },
      },
      {
        id: 2,
        workId: 20,
        name: 'Posto de Trabalho 02',
        lob: 1,
        amplitude: 90,
        standardTime: 70,
        bottleneck: {
          id: 98,
          name: 'Gargalo Secundário',
          standardTime: 110,
          amplitude: 140,
        },
        isAvnav: null,
      },
    ];

    (apiSilent.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetWorkstation({
      cronId: 123,
    });

    expect(apiSilent.get).toHaveBeenCalledWith(
      'WorkInstruction/123/study'
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve propagar erro caso a API falhe', async () => {
    (apiSilent.get as Mock).mockRejectedValue(
      new Error('Erro na API')
    );

    await expect(
      GetWorkstation({ cronId: 123 })
    ).rejects.toThrow('Erro na API');
  });
});

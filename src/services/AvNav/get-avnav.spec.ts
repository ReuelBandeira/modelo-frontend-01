import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetAvanav } from './get-avnav';
import { api } from '@/lib/axios';
import type { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: IAvnavListResponse }>,
  },
}));

describe('GetAvanav service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar os dados do AvNav quando id for informado', async () => {
    const mockResponse: IAvnavListResponse = {
      id: 1,
      videoUrl: 'https://example.com/video.mp4',
      fileName: 'video.mp4',
      videoDuration: 120,
      videoSizeBytes:300,
      cronId: 10,
      workId: 20,
      status: 'APPROVED',
      maskType: 0,
      createdById: 1,
      createdBy: 'user.test',
      createdAt: '2026-01-01T10:00:00Z',
      updatedAt: null,
      deletedAt: null,
      actionsCompletedCount: 2,
      actionsTotalCount: 3,

      configWorkInstruction: {
        worInsId: 100,
        worInsDocNumber: 'DOC-001',
        worInsReviewNumber: 1,
      },

      dataAnalysis: {
        addsValue: '120',
        doesNotAddValue: '80',
        waste: '30',
        totalTime: '230',

        distributionChart: [
          { name: 'AV', value: '120' },
          { name: 'NAV', value: '80' },
          { name: 'Waste', value: '30' },
        ],

        legendDistributionChart: {
          avLabel: 'Agrega Valor',
          avValue: '120',
          navLabel: 'Não Agrega Valor',
          navValue: '80',
          wasteLabel: 'Desperdício',
          wasteValue: '30',
        },

        workZoneChart: [
          { name: 'A', value: '150' },
          { name: 'AA', value: '80' },
        ],

        legendWorkZoneChart: {
          aLabel: 'Zona A',
          aValue: '150',
          aaLabel: 'Zona AA',
          aaValue: '80',
        },

        wasteCount: 5,
      },

      cronoanalysisRequest: {
        dataLob: 123,
      },

      workInstruction: {
        workId: 20,
        workAcronym: 'OP20',
        workName: 'Operação 20',
        createdAt: '2026-01-01T09:00:00Z',
        updatedAt: null,
        workCollecId: 999,
        workOperatorName: 'Operador Teste',
        workStandardTime: 45,
        samples: [],
        cronoanalysisRequest: {},
      },
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetAvanav({ id: 1 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/1'
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve retornar null quando id não for informado', async () => {
    const result = await GetAvanav({});

    expect(api.get).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('deve retornar null quando ocorrer erro na requisição', async () => {
    (api.get as Mock).mockRejectedValue(new Error('Erro de API'));

    const result = await GetAvanav({ id: 1 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavStudy/1'
    );

    expect(result).toBeNull();
  });
});

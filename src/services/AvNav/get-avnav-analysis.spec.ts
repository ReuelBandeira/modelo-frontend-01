import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import { GetStudyItemSummary } from './get-avnav-analysis';
import { api } from '@/lib/axios';
import type { IStudyItemSummaryResponse } from '@/interfaces/AvNav/IAnalysis';

// Mock do api.get
vi.mock('@/lib/axios', () => ({
  api: {
    get: vi.fn() as unknown as (
      url: string
    ) => Promise<{ data: IStudyItemSummaryResponse }>,
  },
}));

describe('GetStudyItemSummary service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deve retornar o resumo do estudo quando studyId for informado', async () => {
    const mockResponse: IStudyItemSummaryResponse = {
      addsValue: '120',
      doesNotAddValue: '80',
      waste: '30',
      totalTime: '230',
      distributionChart: [
        { name: 'AV', value: 120 },
        { name: 'NAV', value: 80 },
        { name: 'Waste', value: 30 },
      ],
      dataAnalysis: [],
      legendDistributionChart: {
        avLabel: 'Agrega Valor',
        avValue: '120',
        avValueTime: '120',
        avValueTimePercentage: '100',
        navValueTime:'80',
        navValueTimePercentage:'80',
        wasteValuePercentage:'30',
        wasteValueTime:'30', 
        navLabel: 'Não Agrega Valor',
        navValue: '80',
        wasteLabel: 'Desperdício',
        wasteValue: '30',
      },
      workZoneChart: [
        { name: 'Zona C', value: 150 },
        { name: 'Zona D', value: 80 },
      ],
      legendWorkZoneChart: {
        cLabel: 'Zona C',
        cValue: '150',
        dLabel: 'Zona D',
        dValue: '80',
      },
      wasteCount: 5,
    };

    (api.get as Mock).mockResolvedValue({
      data: mockResponse,
    });

    const result = await GetStudyItemSummary({ studyId: 10 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavOperation/studyId/10'
    );

    expect(result).toEqual(mockResponse);
  });

  it('deve retornar null quando studyId não for informado', async () => {
    const result = await GetStudyItemSummary({});

    expect(api.get).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('deve retornar undefined quando ocorrer erro na requisição', async () => {
    (api.get as Mock).mockRejectedValue(new Error('Erro de API'));

    const result = await GetStudyItemSummary({ studyId: 10 });

    expect(api.get).toHaveBeenCalledWith(
      '/AvNavOperation/studyId/10'
    );

    expect(result).toBeUndefined();
  });
});

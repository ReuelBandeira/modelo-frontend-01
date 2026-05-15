import { GetStudy } from './get-study';
import { api } from '@/lib/axios';
import { vi } from 'vitest'; // 👈 importa vi
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';

vi.mock('@/lib/axios'); // 👈 substitui jest.mock

describe('GetStudy API Function', () => {
  const mockResponse: StudyResponse = {
    busName: 'Extrema',
    cronProduct: 'ASD3 - Bicicleta Aro 29',
    worInsDocNumber: 30,
    worInsReviewNumber: 30,
    userName: 'Marcela Rocha',
    cronDescription: 'Valores fora de conformidade',
    cronDeadLine: '28/02/2025',

    dataWorkSupport: 1.05,
    dataWorkMonitor: 1.02,
    dataWorkHcLineSupply: 1.08,
    dataWorkLineHC: 1.03,
    dataWorkAreaKit: 1.04,

    dataWorkBottleneck: '2',

    dataUph: 123,
    dataAmountlHc: 3,
    dataUpph: 41,
    dataStandardTime: 17.83,
    dataBottleneck: 29.33,
    dataLob: 0.61,
    amountWorkstation: 3,
    totalTime: 53.48,
    mediaTime: 17.83,
    listStandardTime: [6.23, 17.83, 29.33],
    createdAt: '21/02/2025',
    cronStatusCollect: 5,

    listDispersal: [
      {
        name: 'Montagem',
        lic: 1,
        lsc: 2,
        sample: [{ sample: 1 }, { sample: 2 }, { sample: 3 }],
      },
      {
        name: 'Inspeção',
        lic: 2,
        lsc: 3,
        sample: [{ sample: 4 }, { sample: 5 }],
      },
    ],
  };

  it('should fetch study data successfully', async () => {
    vi.mocked(api.get).mockResolvedValue({ data: mockResponse });

    const response = await GetStudy({ id: 1 });

    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/Study/1');
    expect(response).toEqual(mockResponse);
  });

  it('should handle API errors', async () => {
    vi.mocked(api.get).mockRejectedValue(new Error('API Error'));

    await expect(GetStudy({ id: 1 })).rejects.toThrow('API Error');
    expect(api.get).toHaveBeenCalledWith('/CronoanalysisRequest/Study/1');
  });
});

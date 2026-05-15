import { describe, it, expect, vi } from 'vitest';
import { dataCollectionSchema, DataCollectionSchema } from './DataCollection';
import { Description, Sample } from '@/features/DataCollection/enums/sample';

vi.mock('@/features/DataCollection/enums/sample', () => ({
  Sample: {
    LenMin: 'O valor deve ser no mínimo 1',
  },
  Description: {
    required: 'Descrição obrigatória',
  },
}));

describe('dataCollectionSchema', () => {
  const baseValidData: DataCollectionSchema = {
    CronId: 1,
    CronWorkStationId: 2,
    CronStudyConducted: 'Estudo X',
    CronTurnId: 'T1',
    CronStudyReview: '10',
    WorkInstructions: [
      {
        workId: 1,
        workCollect: true,
        workAcronym: 'ACR',
        workName: 'Trabalho 1',
        workDescription: '',
        workMaximum: '10',
        workMinimum: '1',
        workDesvPad: '2',
        workAverage: '5',
        workAmplitude: '9',
        workOperatorRegistration: '123',
        workOperatorName: 'Operador A',
        workEfficiency: '80',
        workEs: '1',
        workFrequency: '3',
        workFrequencyProduct: '1',
        workHc: '',
        workHcLine: '',
        workAverageTime: '200',
        workNormalizedTime: '240',
        workYs: '2',
        workUph: '23',
        workStandardTime: '260',
        workExceededAmplitude: false,
        workYield: '90',
        samples: Array.from({ length: 10 }, (_, i) => ({
          samId: i + 1,
          samValue: i + 1,
        })),
      },
    ],
  };

  it('deve validar dados completos corretamente', async () => {
    await expect(
      dataCollectionSchema.validate(baseValidData)
    ).resolves.toBeTruthy();
  });

  it('deve falhar se faltarem campos obrigatórios na raiz', async () => {
    // @ts-ignore
    const invalidData = { ...baseValidData, CronTurnId: undefined };
    await expect(dataCollectionSchema.validate(invalidData)).rejects.toThrow();
  });

  it('deve falhar se samples forem menos de 10', async () => {
    const invalidData = {
      ...baseValidData,
      WorkInstructions: [
        {
          ...baseValidData.WorkInstructions[0],
          samples: [{ samId: 1, samValue: 1 }],
        },
      ],
    };
    await expect(dataCollectionSchema.validate(invalidData)).rejects.toThrow(
      'Cada estação deve ter no mínimo 10 Samples'
    );
  });

  it('deve exigir workDescription quando workExceededAmplitude for true', async () => {
    const invalidData = {
      ...baseValidData,
      WorkInstructions: [
        {
          ...baseValidData.WorkInstructions[0],
          workExceededAmplitude: true,
          workDescription: '',
        },
      ],
    };
    await expect(dataCollectionSchema.validate(invalidData)).rejects.toThrow(
      Description.required
    );
  });

  it('deve aceitar workDescription nulo se workExceededAmplitude for false', async () => {
    const validData = {
      ...baseValidData,
      WorkInstructions: [
        {
          ...baseValidData.WorkInstructions[0],
          workExceededAmplitude: false,
          workDescription: null,
        },
      ],
    };
    await expect(
      dataCollectionSchema.validate(validData)
    ).resolves.toBeTruthy();
  });

  it('deve falhar se workFrequencyProduct for menor que 1', async () => {
    const invalidData = {
      ...baseValidData,
      WorkInstructions: [
        {
          ...baseValidData.WorkInstructions[0],
          workFrequencyProduct: '0',
        },
      ],
    };
    await expect(dataCollectionSchema.validate(invalidData)).rejects.toThrow(
      Sample.LenMin
    );
  });

  it('deve transformar samValue com vírgula em número válido', async () => {
    const dataWithComma = {
      ...baseValidData,
      WorkInstructions: [
        {
          ...baseValidData.WorkInstructions[0],
          samples: [
            ...Array.from({ length: 9 }, (_, i) => ({
              samId: i,
              samValue: i + 1,
            })),
            { samId: 10, samValue: '1,5' as any },
          ],
        },
      ],
    };

    const result = await dataCollectionSchema.validate(dataWithComma);
    const lastSample = result.WorkInstructions?.[0].samples?.[9];
    expect(lastSample?.samValue).toBeCloseTo(1.5);
  });
});

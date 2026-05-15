import { describe, it, expect } from 'vitest';
import { createFormWorkInstructionSchema } from './form';
import { DataValidationsEnum } from '@/features/WorkInstructions/Form/enums';

const duplicatedNameMock = [
  {
    product: 'P01',
    documentNumber: 'DOC01',
    duplicatedReview: '1',
    isWorInsStatus: true,
    hasUndefinedMessage: true,
  },
];

const baseValidData = {
  bu: 'BU01',
  product: 'P01',
  secondaryProduct: [101, 102],
  documentNumber: 'DOC01',
  reviewNumber: '2',
  lineType: 'Automática',
  description: 'Descrição válida',
  monitor: 'Sim',
  support: 'Sim',
  lineSupply: 'Sim',
  areakit: 'Sim',
  totalLine: '10',
  totalHc: '5',
  positions: [
    {
      activity: 'Atividade A',
      description: 'Descrição A',
      efficiency: '90',
      hcYield: '95',
      hcLine: 'Linha 1',
      frequency: 'Alta',
      isEditing: false,
    },
  ],
  inEdit: false,
};

describe('createFormWorkInstructionSchema', () => {
  it('valida com sucesso com dados válidos', async () => {
    const schema = createFormWorkInstructionSchema([]);
    await expect(schema.validate(baseValidData)).resolves.toEqual(
      baseValidData
    );
  });

  it('falha se houver revisão duplicada e status ativo', async () => {
    const schema = createFormWorkInstructionSchema(duplicatedNameMock);
    await expect(
      schema.validate({
        ...baseValidData,
        reviewNumber: '1',
      })
    ).rejects.toThrow(DataValidationsEnum.Duplicated);
  });

  it('falha se reviewNumber for menor que a última revisão', async () => {
    const schema = createFormWorkInstructionSchema([], 5);
    await expect(
      schema.validate({
        ...baseValidData,
        reviewNumber: '3',
      })
    ).rejects.toThrow(DataValidationsEnum.MinRevision);
  });
});

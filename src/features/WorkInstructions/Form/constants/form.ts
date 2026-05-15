import {
  DataValidationsEnum,
  WorkstationTableValidationsWorkstationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import * as yup from 'yup';

export const positionSchema = yup.object({
  activity: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required),
  description: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required),
  // hc: yup
  //   .string()
  //   .required(WorkstationTableValidationsWorkstationsEnum.Required),
  efficiency: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required)
    .test('min', 'O número deve ser no mínimo 1', (value) => Number(value) >= 1)
    .test('max', 'O número deve ser no máximo 100', (value) => Number(value) <= 100),
  hcYield: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required)
    .test('min', 'O número deve ser no mínimo 1', (value) => Number(value) >= 1)
    .test('max', 'O número deve ser no máximo 100', (value) => Number(value) <= 100),
  hcLine: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required),
  frequency: yup
    .string()
    .required(WorkstationTableValidationsWorkstationsEnum.Required),
});

export type DuplicatedWorkInstructions = {
  product: string;
  documentNumber: string;
  duplicatedReview: string;
  isWorInsStatus: boolean;
  hasUndefinedMessage: boolean;
};

export const createFormWorkInstructionSchema = (
  duplicatedName: DuplicatedWorkInstructions[],
  lastReviewNumber?: number 
) => {
  return yup.object({
    bu: yup.string().required(DataValidationsEnum.Required),
    product: yup.string().required(DataValidationsEnum.Required),
    secondaryProduct: yup
      .array()
      .nullable()
      .notRequired()
      .of(yup.number().required()),
      // .min(0, DataValidationsEnum.Required)
      // .required(DataValidationsEnum.Required),
    documentNumber: yup.string().required(DataValidationsEnum.Required),
    reviewNumber: yup
    .string()
    .required(DataValidationsEnum.Required)
    .test('duplicated-or-min', function (value) {
      const { product, documentNumber } = this.parent;
      const { createError } = this;

      if (!value) return true;

      const valueNumber = Number(value);

      const duplicatedItem = duplicatedName.find(
        (item) =>
          item.product === product &&
          item.documentNumber === documentNumber &&
          item.duplicatedReview === value
      );

      if (duplicatedItem?.hasUndefinedMessage) {
        return createError({
          message: duplicatedItem.isWorInsStatus
            ? DataValidationsEnum.Duplicated
            : DataValidationsEnum.Revision,
          path: 'reviewNumber',
        });
      }

      if (lastReviewNumber && valueNumber < lastReviewNumber) {
        return createError({
          message: DataValidationsEnum.MinRevision,
          path: 'reviewNumber',
        });
      }

      return true;
    }),
    lineType: yup.string().required(DataValidationsEnum.Required),
    description: yup.string().required(DataValidationsEnum.Required),
    // HC Support
    monitor: yup.string().required(DataValidationsEnum.Required),
    support: yup.string().required(DataValidationsEnum.Required),
    lineSupply: yup.string().required(DataValidationsEnum.Required),
    areakit: yup.string().required(DataValidationsEnum.Required),
    totalLine: yup.string().nullable(),
    totalHc: yup.string().nullable(),
    // Positions
    positions: yup
      .array()
      .required()
      .of(
        positionSchema.concat(
          yup.object({
            isEditing: yup.boolean().required(),
          })
        )
      )
      .required(),
    inEdit: yup.boolean().nullable(),
  });
};

export type PositionSchema = yup.InferType<typeof positionSchema>;

export type PositionWithEditingSchema = PositionSchema & {
  isEditing: boolean;
};

type BaseFormWorkInstructionSchema = yup.InferType<
  ReturnType<typeof createFormWorkInstructionSchema>
>;

export type CreateFormWorkInstructionSchema = Omit<
  BaseFormWorkInstructionSchema,
  'positions'
> & {
  positions: PositionWithEditingSchema[];
};
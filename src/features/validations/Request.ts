import { ValidationFormEnum } from '@/features/Requests/enums';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import * as yup from 'yup';
import { GetValidateItVersion } from '@/features/Cronoanalysis/services/get-validate-it-version';
import { getWorkInstruction } from '@/features/WorkInstructions/services';

dayjs.extend(isSameOrAfter);

const validationCache = new Map<string, boolean>();

async function checkItExists(
  productId: number,
  revisionVersion: number,
  workInstructionId: number
) {
  const key = `${productId}-${revisionVersion}-${workInstructionId}`;
  if (validationCache.has(key)) return validationCache.get(key);

  const workIns = await getWorkInstruction({ id: workInstructionId });
  const res = await GetValidateItVersion({
    productId,
    reviewNumber: revisionVersion,
    docNumber: workIns.worInsDocNumber,
  });

  validationCache.set(key, res.data);
  return res.data;
}

export const requestsSchema = yup.object({
  cronBranchId: yup
    .number()
    .moreThan(0, ValidationFormEnum.Required)
    .required(ValidationFormEnum.Required),

  cronWorkInstructionId: yup
    .number()
    .moreThan(0, ValidationFormEnum.Required)
    .required(ValidationFormEnum.Required),

  cronProductId: yup
    .number()
    .moreThan(0, ValidationFormEnum.Required)
    .required(ValidationFormEnum.Required),

  worInsStatus: yup.boolean().required(),

  cronRevisionVersion: yup
    .string()
    .test('custom-validations', async function (cronRevisionVersion) {
      const { cronProductId, cronWorkInstructionId, worInsStatus } =
        this.parent;

      if (!cronRevisionVersion || Number(cronRevisionVersion) < 0) {
        console.log('caso 01');
        throw this.createError({ message: ValidationFormEnum.Required });
      }

      if (typeof worInsStatus !== 'boolean') {
        console.log('aguardando valor de worInsStatus...');
        return true;
      }

      if (!worInsStatus) {
        console.log('caso 02');
        throw this.createError({
          message: ValidationFormEnum.NoPosts,
        });
      }

      const exists = await checkItExists(
        cronProductId,
        Number(cronRevisionVersion),
        cronWorkInstructionId
      );
      
      if (exists) {
        console.log('caso 03');
        throw this.createError({ message: ValidationFormEnum.Duplicated });
      }
      console.log('nenhum dos casos');

      return true;
    }),

  // cronRevisionVersion: yup
  //   .string()
  //   .test('custom-validations', function (cronRevisionVersion) {
  //     const { worInsStatus, cronProductId, cronWorkInstructionId } =
  //       this.parent;

  //     if (!cronRevisionVersion || Number(cronRevisionVersion) < 0) {
  //       console.log('caso 01');
  //       return this.createError({ message: ValidationFormEnum.Required });
  //     }
  //     if (!worInsStatus) {
  //       console.log('caso 02');
  //       return this.createError({
  //         message: 'Esta instrução de trabalho não possui postos',
  //       });
  //     }

  //     console.log('caso 03');
  //     return checkItExists(
  //       cronProductId,
  //       Number(cronRevisionVersion),
  //       cronWorkInstructionId
  //     ).then((exists) => {
  //       if (exists) {
  //         return this.createError({ message: ValidationFormEnum.Duplicated });
  //       }
  //       return true;
  //     });
  //   }),

  cronUserId: yup
    .number()
    .moreThan(0, ValidationFormEnum.Required)
    .required(ValidationFormEnum.Required),

  cronDeadLine: yup
    .string()
    .required(ValidationFormEnum.Required)
    .test('is-date', ValidationFormEnum.InvalidDate, (value) => {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test('is-not-past', ValidationFormEnum.EarlierDate, (value) => {
      if (!value) return false;
      return dayjs(value).isSameOrAfter(dayjs().startOf('day'));
    })
    .typeError('Por favor, insira uma data válida'),

  cronDescription: yup
    .string()
    .required(ValidationFormEnum.Required)
    .max(250),
});

export const requestsUpdateSchema = yup.object({
  cronUserId: yup
    .number()
    .moreThan(0, ValidationFormEnum.Required)
    .required(ValidationFormEnum.Required),
  cronDeadLine: yup
    .string()
    .required(ValidationFormEnum.Required)
    .test('is-date', ValidationFormEnum.InvalidDate, (value) => {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test('is-not-past', ValidationFormEnum.EarlierDate, (value) => {
      if (!value) return false;
      const today = dayjs().startOf('day');
      const selectedDate = dayjs(value);
      return selectedDate.isSameOrAfter(today);
    })
    .typeError('Por favor, insira uma data válida'),
  cronDescription: yup
    .string()
    .required(ValidationFormEnum.Required)
    .max(250, 'Limite de 250 caracteres'),
});

export const descriptionSchema = yup.object({
  cronDescription: yup
    .string()
    .required(ValidationFormEnum.Required)
    .max(250),
});

export type RequestsSchema = yup.InferType<typeof requestsSchema>;
export type RequestsUpdateSchema = yup.InferType<typeof requestsUpdateSchema>;
export type DescriptionSchema = yup.InferType<typeof descriptionSchema>;

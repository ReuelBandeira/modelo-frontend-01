import * as yup from 'yup';
import { Description, Sample } from '../DataCollection/enums/sample';

export const dataCollectionSchema = yup.object({
  CronId: yup.number().required(),
  CronWorkStationId: yup.number().required(),
  CronStudyConducted: yup.string().required(),
  CronTurnId: yup.string().required('Campo obrigatório'),
  CronStudyReview: yup
    .string()
    .max(2, 'Formato inválido (1-10)')
    .nullable()
    .notRequired(),

  WorkInstructions: yup
    .array(
      yup.object({
        workId: yup.number().required('Campo obrigatório'),
        workAcronym: yup.string(),
        workName: yup.string().required('Campo obrigatório'),

        workDescription: yup //TODO: Transformar a lógica de verificação em função
          .string()
          .nullable()

          .when('workExceededAmplitude', {
            is: true,
            then: (schema) => schema.required(Description.required),
            otherwise: (schema) => schema.notRequired(),
          }),
        workCollect: yup.boolean(),
        workMaximum: yup.string().required('Campo obrigatório'),
        workMinimum: yup.string().required('Campo obrigatório'),
        workDesvPad: yup.string().required('Campo obrigatório'),
        workAverage: yup.string().required('Campo obrigatório'),
        workAmplitude: yup.string().required('Campo obrigatório'),
        workOperatorRegistration: yup.string().required('Campo obrigatório'),
        workOperatorName: yup.string().required('Campo obrigatório'),
        workEfficiency: yup.string().required('Campo obrigatório'),
        workEs: yup.string().required('Campo obrigatório'),
        workFrequency: yup.string().required('Campo obrigatório'),
        workFrequencyProduct: yup.string().test(
          'min-value',
          Sample.LenMin,
          (value) => {
            return Number(value) >= 1;
          }
        ),
        workHc: yup.string(),
        workHcLine: yup.string(),
        workAverageTime: yup.string().required('Campo obrigatório'),
        workNormalizedTime: yup.string().required('Campo obrigatório'),
        workYs: yup.string().required('Campo obrigatório'),
        workUph: yup.string().required('Campo obrigatório'),
        workStandardTime: yup.string().required('Campo obrigatório'),
        workExceededAmplitude: yup.boolean(),
        workYield: yup.string(),
        // .required('Campo obrigatório')
        // .matches(/^\d+$/, 'O valor deve ser um número')
        // .test('min', 'O número deve ser no mínimo 1', (value) => Number(value) >= 1)
        // .test('max', 'O número deve ser no máximo 100', (value) => Number(value) <= 100),
        samples: yup
          .array(
            yup.object({
              samId: yup.number(),
              samValue: yup
                .number()
                .min(1, Sample.LenMin)
                .transform((value, originalValue) => {
                  if (typeof originalValue === 'string') {
                    const normalized = originalValue.replace(',', '.');
                    return Number(normalized);
                  }
                  return originalValue === '' ? '' : value;
                })
                .required('Campo obrigatório'),
            })
          )
          .required('Campo obrigatório')
          .min(10, 'Cada estação deve ter no mínimo 10 Samples'),
      })
    )
    .required(),
});

export type DataCollectionSchema = yup.InferType<typeof dataCollectionSchema>;

import * as yup from 'yup';
import { ValidationFormEnum } from '@/features/Requests/enums';

export const descriptionSchema = yup.object({
  description: yup
    .string()
    .required(ValidationFormEnum.Required)
    .max(250, 'Limite de 250 caracteres'),

  cronAwareAmplitude: yup
    .boolean(),

  cronAwareLob: yup
    .boolean(),

  cronUserId: yup
    .number(),

  cronDeadLine: yup
    .string(),
});

export type DescriptionSchema = yup.InferType<typeof descriptionSchema>;
import * as yup from 'yup';
import { DataValidationsEnum } from '../WorkInstructions/Form/enums';

export const avNavSchema = yup.object({
  workstationId: yup.number().required(DataValidationsEnum.Required),
  videoUrl: yup.string().required(DataValidationsEnum.Required),
});

export const classificationSchema = yup.object({
  typeOperation: yup.string().max(80).required(DataValidationsEnum.Required),
  classification: yup.string().required(DataValidationsEnum.Required),
  workArea: yup.string().required(DataValidationsEnum.Required),
  description: yup.string().max(200).required(DataValidationsEnum.Required),
  startTime: yup.string().required(DataValidationsEnum.Required),
  endTime: yup.string().required(DataValidationsEnum.Required),
  totalTime: yup.string().required(DataValidationsEnum.Required),
});

export type AvNavSchema = yup.InferType<typeof avNavSchema>;
export type ClassificationSchema = yup.InferType<typeof classificationSchema>;
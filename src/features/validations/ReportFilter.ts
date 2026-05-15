import * as yup from 'yup';
import dayjs from 'dayjs';

type FilterType =
  | 'crono-bu'
  | 'crono-responsible'
  | 'lob-condition'
  | 'condition-lob-bu'
  | '';

export const filterSchema = yup.object({
  type: yup
    .mixed<FilterType>()
    .oneOf([
      'crono-bu',
      'crono-responsible',
      'lob-condition',
      'condition-lob-bu',
    ])
    .required('common.validations.required'),

  // bu: yup.number().when('type', {
  //   is: (val: FilterType) => val === 'crono-bu' || val === 'condition-lob-bu',
  //   then: (schema) => schema.required('common.validations.required'),
  //   otherwise: (schema) => schema.strip(),
  // }),

  buCrono: yup.number().when('type', {
    is: (val: FilterType) => val === 'crono-bu',
    then: (schema) => schema.required('Obrigatório'),
    otherwise: (schema) => schema.strip(),
  }),

  buCondition: yup.number().when('type', {
    is: (val: FilterType) => val === 'condition-lob-bu',
    then: (schema) => schema.required('Obrigatório'),
    otherwise: (schema) => schema.strip(),
  }),

  responsible: yup.number().when('type', {
    is: (val: FilterType) => val === 'crono-responsible',
    then: (schema) => schema.required('common.validations.required'),
    otherwise: (schema) => schema.strip(),
  }),

  status: yup.string().when('type', {
    is: (val: FilterType) => val === 'crono-responsible',
    then: (schema) => schema.required('common.validations.required'),
    otherwise: (schema) => schema.strip(),
  }),

  lob: yup.string().when('type', {
    is: (val: FilterType) => val === 'lob-condition',
    then: (schema) => schema.required('common.validations.required'),
    otherwise: (schema) => schema.strip(),
  }),

  center: yup.number().nullable().required('common.validations.required'),

  startDate: yup
    .string()
    .required('common.validations.rangePicker.start')
    .test('is-valid', 'common.validations.rangePicker.invalid', (value) =>
      dayjs(value).isValid()
    ),

  endDate: yup
    .string()
    .required('common.validations.rangePicker.end')
    .test('is-valid', 'common.validations.rangePicker.invalid', (value) =>
      dayjs(value).isValid()
    )
    .test(
      'is-after-start',
      'common.validations.rangePicker.endStart',
      function (endDate) {
        const startDate = this.parent.startDate;
        return dayjs(endDate).isSameOrAfter(dayjs(startDate));
      }
    ),
});

export type FilterSchema = yup.InferType<typeof filterSchema>;
import * as yup from 'yup';
import dayjs from 'dayjs';

export const filterDashboardSchema = yup.object({
  center: yup.number().required('common.validations.required'),
  startDate: yup
    .string()
    .required('common.validations.required')
    .test('is-valid', 'common.validations.rangePicker.startEnd', (value) =>
      dayjs(value).isValid()
    ),

  endDate: yup
    .string()
    .required('common.validations.required')
    .test('is-valid', 'Data inválida', (value) => dayjs(value).isValid())
    .test(
      'is-after-start',
      'common.validations.rangePicker.endStart',
      function (endDate) {
        const startDate = this.parent.startDate;
        return dayjs(endDate).isSameOrAfter(dayjs(startDate));
      }
    ),
});

export type FilterDashboardSchema = yup.InferType<typeof filterDashboardSchema>;
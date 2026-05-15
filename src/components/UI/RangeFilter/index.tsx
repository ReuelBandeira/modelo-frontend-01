import {
  Control,
  // Controller,
  FieldValues,
  Path,
  // useFormContext,
  UseFormGetValues,
  UseFormTrigger,
} from 'react-hook-form';
import {
  // DatePicker,
  LocalizationProvider,
} from '@mui/x-date-pickers';
import { DatePicker } from '@/components/UI/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ptBR } from '@mui/x-date-pickers/locales';
import dayjs from 'dayjs';
import { Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';

type DateRangePickerProps<T extends FieldValues> = {
  startFieldName: Path<T>;
  endFieldName: Path<T>;
  labelStart?: string;
  labelEnd?: string;

  control: Control<T>;
  trigger: UseFormTrigger<T>;
  getValues: UseFormGetValues<T>;
};

export function DateRangePicker<T extends FieldValues>({
  startFieldName,
  endFieldName,
  labelStart,
  labelEnd,
  control,
  getValues,
  trigger,
}: DateRangePickerProps<T>) {
  // const { control, trigger, getValues } = useFormContext<T>();

  const { t } = useTranslation();
  const timeoutRef = useRef<NodeJS.Timeout>();

  // const startOfMonth = dayjs().startOf('month').toISOString();
  // const endOfMonth = dayjs().endOf('month').toISOString();

  const handleValidation = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const values = getValues();
      console.log(values);
      if (values[startFieldName] && values[endFieldName]) {
        trigger([startFieldName, endFieldName]);
      }
    }, 300);
  };

  return (
    <LocalizationProvider
      dateAdapter={AdapterDayjs}
      adapterLocale="pt-br"
      localeText={ptBR.components.MuiLocalizationProvider.defaultProps.localeText}
    >
      <Stack spacing={{ lg: 1, xl: 2 }} direction="row">
        <DatePicker<T>
          controlId="start-date-datepicker"
          control={control}
          controlName={startFieldName}
          label={labelStart || t('common.period.start')}
          // onChange={(date, field) => {
          //   field.onChange(date ? dayjs(date).startOf('day').toISOString() : null);
          //   handleValidation();
          // }}
          onValueChange={(date, field) => {
            field.onChange(date ? dayjs(date).startOf('day').toISOString() : null);
            handleValidation();
          }}
        />
        {/* <Controller
          name={startFieldName}
          control={control}
          defaultValue={startOfMonth}
          render={({ field, fieldState }) => (
            <DatePicker
              label={labelStart || t('common.period.start')}
              value={field.value ? dayjs(field.value) : null}
              format="DD/MM/YYYY"
              onChange={(date) => {
                field.onChange(date ? dayjs(date).startOf('day').toISOString() : null);
                handleValidation();
                // trigger(startFieldName);
                // trigger(endFieldName);
              }}
              slotProps={{
                textField: {
                  error: !!fieldState.error,
                  helperText: t(fieldState.error?.message || ''),
                  fullWidth: true,
                },
              }}
            />
          )}
        /> */}
        <DatePicker<T>
          controlId="end-date-datepicker"
          control={control}
          controlName={endFieldName}
          label={labelEnd || t('common.period.end')}
          onValueChange={(date, field) => {
            console.log(field);
            field.onChange(date ? dayjs(date).startOf('day').toISOString() : null);
            handleValidation();
          }}
        />
        {/* <Controller
          name={endFieldName}
          control={control}
          defaultValue={endOfMonth}
          render={({ field, fieldState }) => (
            <DatePicker
              label={labelEnd || t('common.period.end')}
              value={field.value ? dayjs(field.value) : null}
              format="DD/MM/YYYY"
              onChange={(date) => {
                field.onChange(date ? dayjs(date).endOf('day').toISOString() : null);
                handleValidation();
                // trigger(startFieldName);
                // trigger(endFieldName);
              }}
              slotProps={{
                textField: {
                  error: !!fieldState.error,
                  helperText: t(fieldState.error?.message || ''),
                  fullWidth: true,
                },
              }}
            />
          )}
        /> */}
      </Stack>
    </LocalizationProvider>
  );
}

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import {
  DatePicker as DatePickerBase,
  DatePickerProps as DatePickerBaseProps,
} from '@mui/x-date-pickers/DatePicker';
import { enUS, ptBR } from '@mui/x-date-pickers/locales';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { PickerValidDate } from '@mui/x-date-pickers/models';
import dayjs, { Dayjs } from 'dayjs';
import { useMemo } from 'react';
import { Control, Controller, ControllerRenderProps, FieldValues, Path } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import 'dayjs/locale/en';
import 'dayjs/locale/pt-br';

interface DatePickerProps<
  T extends FieldValues,
  TDate extends PickerValidDate,
  TEnableAccessibleFieldDOMStructure extends boolean,
> extends DatePickerBaseProps<TDate, TEnableAccessibleFieldDOMStructure> {
  control: Control<T>;
  controlName: Path<T>;
  controlId?: string;
  label: string;
  onValueChange?: (value: TDate | null, field: ControllerRenderProps<T, Path<T>>) => void;
}

export function DatePicker<
  T extends FieldValues,
  TDate extends PickerValidDate = Dayjs,
  TEnableAccessibleFieldDOMStructure extends boolean = false,
>({
  controlName,
  control,
  controlId,
  label,
  ...props
}: DatePickerProps<T, TDate, TEnableAccessibleFieldDOMStructure>) {
  const { i18n, t } = useTranslation();

  const { language, locale, format } = useMemo(() => {
    if (i18n.language.toLowerCase().includes('en'))
      return { language: 'en', locale: enUS, format: 'MM/DD/YYYY' };

    return { language: 'pt-br', locale: ptBR, format: 'DD/MM/YYYY' };
  }, [i18n.language]);

  return (
    <Controller
      name={controlName}
      control={control}
      render={({ field, field: { value, onChange, ...rest }, fieldState }) => (
        <LocalizationProvider
          dateAdapter={AdapterDayjs}
          adapterLocale={language}
          localeText={locale.components.MuiLocalizationProvider.defaultProps.localeText}
        >
          <DatePickerBase
            {...props}
            {...rest}
            value={value ? (dayjs(value) as TDate) : null}
            onChange={(newValue) => {
              onChange(newValue);
              props.onValueChange?.(newValue, field);
            }}
            dayOfWeekFormatter={(date) =>
              dayjs(date as Parameters<typeof dayjs>[0])
                .locale(language)
                .format('ddd')
                .charAt(0) 
                .toUpperCase()
            }
            format={format}
            label={t(label)}
            slotProps={{
              popper: {
                sx: {
                  '& .MuiPaper-root': {
                    boxShadow: '0px 2px 8px 0px #0000001F',
                    marginBlock: '.5rem',
                    borderRadius: '8px',
                  },
                },
              },
              textField: {
                id: controlId,
                error: !!fieldState.error,
                helperText: t(fieldState.error?.message as string),
                sx: {
                  width: '100%',
                  '&:has(.Mui-error)': {
                    marginBottom: '0.5rem',
                  },
                  '&:not(:has(.Mui-error))': {
                    marginBottom: '1.6625rem',
                  },
                },
              },
              calendarHeader: {
                sx: {
                  '& .MuiPickersCalendarHeader-label': {
                    textTransform: 'capitalize',
                  },
                },
              },
            }}
          />
        </LocalizationProvider>
      )}
    />
  );
}

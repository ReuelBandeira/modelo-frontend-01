import { Input } from '@/components/UI/Input';
import { ClassificationSchema } from '@/features/validations/AvNav';
import { Grid2, TextField } from '@mui/material';
import { useEffect, useMemo } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { Textarea } from '@/components/UI/Textarea';
import { Select } from '@/components/UI/Select';
import { MaskedTimeInput } from '../maskedTime';
import { useTranslation } from 'react-i18next';
import BigNumber from 'bignumber.js';
import { toast } from 'react-toastify';

type TimePeriod = { start: number; end: number };

type TimeMarkerProps = {
  periods: TimePeriod[];
  onAddPeriod: () => void;
  maskKey: string;
  uploadedVideoSeconds?: number;
  onStartTimeInput?: (value: string) => void;
  onEndTimeInput?: (value: string) => void;
};

const enum ClassificationTypesEnum {
  AV = 1,
  NAV = 2,
  WASTE = 3,
}

const enum ZoneTypesEnum {
  A = 1,
  AA = 2,
  B = 3,
  C = 4,
  D = 5,
}

export function TimeMarker({
  periods,
  onAddPeriod,
  maskKey,
  uploadedVideoSeconds,
  onStartTimeInput,
  onEndTimeInput,
}: TimeMarkerProps) {
  console.log('periods', periods);
  console.log('onAddPeriod', onAddPeriod);
  const { t } = useTranslation();

  const { control, setValue } = useFormContext<ClassificationSchema>();
  useWatch({ control, name: ['startTime', 'endTime', 'totalTime'] });

  const startTime = useWatch({ control, name: 'startTime' });
  const endTime = useWatch({ control, name: 'endTime' });

  const toCentiseconds = (value: string | number | null | undefined) => {
    const numeric = Number(String(value ?? '').replace(',', '.'));
    if (!Number.isFinite(numeric)) return 0;
    return Math.round((numeric + Number.EPSILON) * 100);
  };

  const handleEndTimeChange = (value: string, onChange: (value: any) => void) => {
    const normalized = value.replace('.', ',');
    const valueCs = toCentiseconds(normalized);
    const maxCs = toCentiseconds(uploadedVideoSeconds);

    if (valueCs <= 0) {
      onChange(normalized);
      onEndTimeInput?.(normalized);
      return;
    }

    if (maxCs > 0 && valueCs > maxCs) {
      toast.error('O tempo final não deve ser maior que o tempo total do vídeo.');
      return;
    }

    onChange(normalized);
    onEndTimeInput?.(normalized);
  };

  useEffect(() => {
    if (startTime && endTime) {
      const start = new BigNumber(String(startTime).replace(',', '.'));
      const end = new BigNumber(String(endTime).replace(',', '.'));

      if (!start.isNaN() && !end.isNaN() && end.isGreaterThan(start)) {
        const total = end.minus(start);

        const fixed = total.toFixed(2);
        const [intPart, decimalPart] = fixed.split('.');

        const formatted = `${intPart.padStart(2, '0')},${decimalPart}`;

        setValue('totalTime', formatted, { shouldValidate: true });
      } else {
        setValue('totalTime', '', { shouldValidate: true });
      }
    } else {
      setValue('totalTime', '', { shouldValidate: true });
    }
  }, [startTime, endTime, setValue]);

  const filteredOptions = useMemo(() => {
    const allOptions = [
      { text: 'A', value: ZoneTypesEnum.A },
      { text: 'AA', value: ZoneTypesEnum.AA },
      { text: 'B', value: ZoneTypesEnum.B },
      { text: 'C', value: ZoneTypesEnum.C },
      { text: 'D', value: ZoneTypesEnum.D },
    ];

    if (maskKey === '2') {
      return allOptions.filter((opt) => ['A', 'B', 'C'].includes(opt.text));
    }
    return allOptions;
  }, [maskKey]);

  return (
    <Grid2 container columnSpacing={3}>
      <Grid2 size={12}>
        <Input<ClassificationSchema>
          id="operation-type-id"
          control={control}
          controlName="typeOperation"
          label={t('avnav.classification.form.typeOperation')}
          slotProps={{ input: { maxLength: 80 } }}
          hasCleanButton
        />
      </Grid2>
      <Grid2 size={12}>
        <Select<ClassificationSchema>
          id="classification-type-id"
          control={control}
          controlName="classification"
          label={t('avnav.classification.form.classification')}
          sx={{ marginBottom: '1.25rem !important' }}
          options={[
            { text: 'AV', value: ClassificationTypesEnum.AV },
            { text: 'NAV', value: ClassificationTypesEnum.NAV },
            { text: 'DESPERDÍCIO', value: ClassificationTypesEnum.WASTE },
          ]}
        />
      </Grid2>
      <Grid2 size={12}>
        <Select<ClassificationSchema>
          id="zone-type-id"
          control={control}
          controlName="workArea"
          label={t('avnav.classification.form.workZone')}
          sx={{ marginBottom: '1.25rem !important' }}
          options={filteredOptions}
        />
      </Grid2>
      <Grid2 size={12}>
        <Textarea<ClassificationSchema>
          id="description-id"
          control={control}
          controlName="description"
          label={t('avnav.classification.form.description')}
          minRows={2}
          characterCount={{ max: 200 }}
          formatData={{ pattern: /^\s+/ }}
          sx={{ '& .MuiInputBase-root': { paddingBottom: '27.5px' } }}
        />
      </Grid2>
      <Grid2 size={4}>
        <Controller
          name="startTime"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={t('avnav.classification.form.startTime')}
              value={field.value ? field.value.toString().replace('.', ',') : ''}
              InputProps={{
                inputComponent: MaskedTimeInput as any,
                inputProps: {
                  name: field.name,
                  onAccept: (value: string) => {
                    const normalized = value.replace('.', ',');
                    field.onChange(normalized);
                    onStartTimeInput?.(normalized);
                  },
                },
              }}
            />
          )}
        />
      </Grid2>

      <Grid2 size={4}>
        <Controller
          name="endTime"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label={t('avnav.classification.form.endTime')}
              value={field.value ? field.value.toString().replace('.', ',') : ''}
              InputProps={{
                inputComponent: MaskedTimeInput as any,
                inputProps: {
                  name: field.name,
                  onAccept: (value: string) => handleEndTimeChange(value, field.onChange),
                },
              }}
            />
          )}
        />
      </Grid2>

      <Grid2 size={4}>
        <Input<ClassificationSchema>
          id="total-time-id"
          control={control}
          controlName="totalTime"
          label={t('avnav.classification.form.totalTime')}
          disabled
        />
      </Grid2>
    </Grid2>
  );
}

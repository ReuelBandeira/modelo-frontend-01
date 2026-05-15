import {
  FormHelperText,
  Grid2,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  useTheme,
} from '@mui/material';

import { Input } from '@/components/UI/Input';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { DataCollectionSchema } from '@/features/validations/DataCollection';
import { useDisposalMedia } from '@/hooks/calcs/useDisposalMedia';
import { TrashIcon } from '@assets/icons/trash';
import AddIcon from '@mui/icons-material/Add';
import BigNumber from 'bignumber.js';
import { useEffect, useState } from 'react';
import { Controller, useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Title } from '../../styles';
import { GridContentSample, TitleIdSample, TitleSample } from './styles';

type SampleFields = {
  workstationIndex: number;
  isCollectDisabled?: boolean;
};

export const SampleFields = ({ workstationIndex, isCollectDisabled }: SampleFields) => {
  const [minDisposal, setMinDisposal] = useState(new BigNumber(0));
  const [maxDisposal, setMaxDisposal] = useState(new BigNumber(0));
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  const isPtBR = i18n.language === 'pt-BR' || i18n.language === 'pt';
  const decimalSeparator = isPtBR ? ',' : '.';

  const { control, trigger, getValues, clearErrors } = useFormContext<DataCollectionSchema>();

  const {
    fields: samples,
    append: addSample,
    remove: removeSample,
  } = useFieldArray({
    control,
    name: `WorkInstructions.${workstationIndex}.samples` as const,
    keyName: 'id',
  });

  const watchedSamples = useWatch({
    control,
    name: `WorkInstructions.${workstationIndex}.samples`,
  });

  const exceededAmplitude = useWatch({
    control,
    name: `WorkInstructions.${workstationIndex}.workExceededAmplitude`,
  });

  const frequencyProductField = useWatch({
    control,
    name: `WorkInstructions.${workstationIndex}.workFrequencyProduct`,
  });

  const sampleValues =
    watchedSamples
      ?.map((sample) => Number(sample.samValue))
      .filter((value): value is number => value !== undefined && value !== 0 && value !== null) ??
    [];
  const disposal = useDisposalMedia(`disposal-${workstationIndex}`, sampleValues);

  useEffect(() => {
    setMinDisposal(disposal?.min ?? new BigNumber(0));
    setMaxDisposal(disposal?.max ?? new BigNumber(0));
  }, [watchedSamples]);

  const handleRemoveSample = (id: string) => {
    const indexToRemove = samples.findIndex((sample) => sample.id === id);
    if (indexToRemove !== -1) removeSample(indexToRemove);

    const fieldName = `WorkInstructions.${workstationIndex}.workDescription` as const;
    trigger(fieldName);
    console.log(control._formState);
  };

  //Outliers
  const rawValues = watchedSamples?.map((s) => Number(s.samValue)) ?? [];
  const minVal = Math.min(...rawValues);
  const maxVal = Math.max(...rawValues);

  const outlierIndexes = new Set<number>();
  const firstMinIndex = rawValues.findIndex((v) => v === minVal);
  const firstMaxIndex = rawValues.findIndex((v, i) => v === maxVal && i !== firstMinIndex);

  if (firstMinIndex !== -1) outlierIndexes.add(firstMinIndex);
  if (firstMaxIndex !== -1) outlierIndexes.add(firstMaxIndex);

  useEffect(() => {
    const fieldName = `WorkInstructions.${workstationIndex}.workDescription` as const;

    setTimeout(() => {
      trigger(fieldName).then(() => {
        if (!exceededAmplitude && !getValues(fieldName)) {
          clearErrors(fieldName);
        }
      });
    }, 0);
  }, [exceededAmplitude]);

  return (
    <Stack spacing={2}>
      <Title>{t(cardWorkstationEnum.Samples)}</Title>
      <Grid2 container spacing={2} sx={{ flexGrow: 1 }}>
        <Grid2 size={3}>
          <Tooltip
            title={t('recollection.requestData.tooltip.postNotSelected')}
            disableHoverListener={isCollectDisabled}
            disableInteractive={isCollectDisabled}
            disableFocusListener={isCollectDisabled}
          >
            <span style={{ width: '100%' }}>
            <Input<DataCollectionSchema>
              id="frequency-product-input"
              control={control}
              disabled={!isCollectDisabled}
              controlName={`WorkInstructions.${workstationIndex}.workFrequencyProduct`}
              label={t('collect.cards.workstation.freqProduct.title')}
              // formatData={{ pattern: /[^1-9]/g }}
              formatData={{ pattern: /\D/g }}
            />
            </span>
          </Tooltip>
        </Grid2>
      </Grid2>
      <Stack spacing={2}>
        <Grid2 container spacing={6} sx={{ flexGrow: 1, '--Grid-rowSpacing': '0px' }}>
          {samples.map((sample, sampleIndex) => (
            <GridContentSample size={3} key={`${sample.id}-${sampleIndex}`}>
              <Controller
                name={`WorkInstructions.${workstationIndex}.samples.${sampleIndex}.samValue`}
                control={control}
                render={({ field, fieldState }) => {
                  const watchedValue = useWatch({
                    control,
                    name: `WorkInstructions.${workstationIndex}.samples.${sampleIndex}.samValue`,
                  });

                  const handleAccept = (value: string) => {
                    let stringValue = value.toString();

                    if (stringValue.length === 5 && !stringValue.includes(decimalSeparator)) {
                      stringValue =
                        stringValue.slice(0, -1) + decimalSeparator + stringValue.slice(-1);
                    }

                    const cleaned = stringValue.replace(decimalSeparator, '.');
                    field.onChange(cleaned);
                  };

                  return (
                    <Stack spacing={0.1}>
                      <Stack direction="row">
                        <TitleIdSample
                          $isFilled={!!!watchedValue}
                          $isOutlier={outlierIndexes.has(sampleIndex)}
                          $isDisposal={
                            !!watchedValue &&
                            (new BigNumber(watchedValue).isLessThan(minDisposal) ||
                              new BigNumber(watchedValue).isGreaterThan(maxDisposal))
                          }
                        >
                          <TitleSample>{sampleIndex + 1}</TitleSample>
                        </TitleIdSample>
                        <Tooltip
                          title={t('recollection.requestData.tooltip.postNotSelected')}
                          disableHoverListener={isCollectDisabled}
                          disableInteractive={isCollectDisabled}
                          disableFocusListener={isCollectDisabled}
                        >
                        <TextField
                          label={t(cardWorkstationEnum.Sample)}
                          type="text"
                          error={!!fieldState.error}
                          fullWidth
                          disabled={!isCollectDisabled}
                          variant="outlined"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: '0px 6px 6px 0px !important',
                              '& fieldset': {
                                borderColor:
                                  outlierIndexes.has(sampleIndex) && !!!!watchedValue
                                    ? '#FF8200'
                                    : '',
                              },
                            },
                            '& .MuiFormHelperText-root.Mui-error': {
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              lineHeight: '130%',
                              marginLeft: '1rem',
                            },
                          }}
                          InputProps={{
                            inputProps: {
                              mask: t('collect.masks.sample'),
                              name: field.name,
                              onAccept: handleAccept,
                              decimalSeparator: t('collect.masks.sample').includes(',') ? ',' : '.',
                            },
                          }}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/[^\d]/g, '');

                            if (!raw) {
                              field.onChange('');
                              return;
                            }
                            const digits = raw.slice(0, 6);

                            let formatted = '';

                            if (digits.length <= 2) {
                              formatted = `0.${digits.padStart(2, '0')}`;
                            } else {
                              const intPart = digits.slice(0, digits.length - 2);
                              const decimalPart = digits.slice(-2);
                              formatted = `${parseInt(intPart, 10)}.${decimalPart}`;
                              // formatted = `${parseInt(intPart, 10)}${decimalSeparator}${decimalPart}`;
                            }

                            field.onChange(formatted);
                          }}
                          onBlur={() => {
                            // const value = String(field.value).replace(',', '.');
                            const value = String(field.value).replace(decimalSeparator, '.');
                            const num = new BigNumber(value);
                            if (num.isNaN()) {
                              field.onChange('');
                            } else {
                              field.onChange(num.toFixed(2));
                              // field.onChange(num.toFixed(2).replace('.', decimalSeparator));
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();

                              const nextInput = document.querySelector(
                                `input[name="WorkInstructions.${workstationIndex}.samples.${sampleIndex + 1}.samValue"]`
                              ) as HTMLElement;

                              if (nextInput) {
                                nextInput.focus();
                              }
                            }
                          }}
                          // value={field.value || ''}
                          // value={displayedValue}
                          value={
                            field.value ? field.value.toString().replace('.', decimalSeparator) : ''
                          }
                        />
                      </Tooltip>
                      </Stack>

                      <FormHelperText
                        error={!!fieldState.error}
                        sx={{
                          minHeight: '3rem',
                          textAlign: 'right',
                          width: '100%',
                          paddingRight: '14px',
                        }}
                      >
                        {fieldState.error?.message
                          ? t(fieldState.error?.message)
                          : !!field.value && Number(frequencyProductField) > 1
                            ? t('collect.cards.workstation.freqProduct.subtitle') +
                              (field.value / Number(frequencyProductField))
                                .toFixed(2)
                                .replace('.', decimalSeparator)
                            : ''}
                      </FormHelperText>
                    </Stack>
                  );
                }}
              />

              <Grid2
                size={8}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  marginBottom: '3rem',
                }}
              >
                {sampleIndex >= 12 && (
                  <IconButton
                    onClick={() => {
                      handleRemoveSample(sample.id);
                    }}
                    sx={{
                      boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.16)',
                      position: 'absolute',
                      right: '2.8rem',
                      backgroundColor: theme.palette.buttons.btSamplesArea,
                    }}
                  >
                    <TrashIcon />
                  </IconButton>
                )}
                {samples.length !== 15 && sampleIndex === samples.length - 1 && (
                  <Tooltip
                    title={t('recollection.requestData.tooltip.postNotSelected')}
                    disableHoverListener={isCollectDisabled}
                    disableInteractive={isCollectDisabled}
                    disableFocusListener={isCollectDisabled}
                  >
                  <IconButton
                    onClick={() => {
                      addSample(
                        // @ts-ignore
                        { id: Math.random().toString(), samId: 0, samValue: null },
                        { shouldFocus: false }
                      );
                    }}
                    disabled={!isCollectDisabled}
                    sx={{
                      boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.16)',
                      position: 'absolute',
                      right: sampleIndex > 11 ? '-0.1rem' : '',
                      backgroundColor: theme.palette.buttons.btSamplesArea,
                    }}
                  >
                    <AddIcon sx={{ fontSize: '1.2rem' }} />
                  </IconButton>
                  </Tooltip>
                )}
              </Grid2>
            </GridContentSample>
          ))}
        </Grid2>
      </Stack>
    </Stack>
  );
};

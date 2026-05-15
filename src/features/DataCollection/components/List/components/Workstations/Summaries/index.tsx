import { AlertCollectIcon } from '@/assets/icons/alertCollect';
import { Resume } from '@/components/Resume';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { DataCollectionSchema } from '@/features/validations/DataCollection';
import { usePatternDeviation } from '@/hooks/calcs/useCalcPatternDeviation';
import { useRangeValue } from '@/hooks/calcs/useCalcRange';
import { useUph } from '@/hooks/calcs/useCalcUph';
import { useRangeStore } from '@/store/range';
import { CalcInternalMedia } from '@/utils/CalcInternalMedia';
import { CalcMaximum } from '@/utils/CalcMaximum';
import { CalcMinimum } from '@/utils/CalcMinimum';
import { Box, Grid2, useTheme } from '@mui/material';
import BigNumber from 'bignumber.js';
import { useEffect, useMemo, useRef } from 'react';
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

type SummariesProps = {
  indexWorkstation: number;
};

function calculateCleanSampleValues(samples: any[]): number[] {
  const values =
    samples
      ?.map((sample) => Number(sample.samValue))
      .filter((v): v is number => v !== undefined && v !== 0 && v !== null) ?? [];

  if (values.length <= 2) return [];

  const valuesCopy = [...values];
  const min = Math.min(...valuesCopy);
  const max = Math.max(...valuesCopy);

  const minIndex = valuesCopy.indexOf(min);
  if (minIndex !== -1) valuesCopy.splice(minIndex, 1);

  const maxIndex = valuesCopy.indexOf(max);
  if (maxIndex !== -1) valuesCopy.splice(maxIndex, 1);

  return valuesCopy;
}

export function Summaries({ indexWorkstation }: SummariesProps) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { control, setValue, getValues } = useFormContext<DataCollectionSchema>();
  const posts = useRangeStore((state) => state.posts);
  const setPosts = useRangeStore((state) => state.setPosts);

  const watchedSamples = useWatch({
    control,
    name: `WorkInstructions.${indexWorkstation}.samples`,
  });
  const yieldField = useWatch({
    control,
    name: `WorkInstructions.${indexWorkstation}.workYield`,
  });
  const effiField = useWatch({
    control,
    name: `WorkInstructions.${indexWorkstation}.workEfficiency`,
  });
  const qtdPostsField = useWatch({
    control,
    name: `WorkInstructions.${indexWorkstation}.workFrequency`,
  });
  const freqField = useWatch({
    control,
    name: `WorkInstructions.${indexWorkstation}.workFrequencyProduct`,
  });

  const { fields: sampleFields } = useFieldArray({
    control,
    name: `WorkInstructions.${indexWorkstation}.samples`,
  });

  const sampleValues = calculateCleanSampleValues(watchedSamples ?? []);

  const calcInternalMedia = CalcInternalMedia({ values: sampleValues });
  const calcMax = CalcMaximum({ values: sampleValues });
  const calcMin = CalcMinimum({ values: sampleValues });
  const calcRange = useRangeValue(`range-${indexWorkstation}`, sampleValues);
  const calcPatternDeviation = usePatternDeviation(`pattern-${indexWorkstation}`, sampleValues);
  const calcUphStdTime = useUph(
    `uph-${indexWorkstation}`,
    sampleValues,
    new BigNumber(Number(yieldField)).div(100),
    new BigNumber(Number(effiField)),
    new BigNumber(Number(qtdPostsField)),
    calcInternalMedia || new BigNumber(0),
    new BigNumber(Number(freqField))
  );

  const calculations = useMemo(() => {
    return {
      max: calcMax || new BigNumber(0),
      min: calcMin || new BigNumber(0),
      range: calcRange || new BigNumber(0),
      patternDeviation: calcPatternDeviation || new BigNumber(0),
      internalMedia: calcInternalMedia || new BigNumber(0),
      uph: calcUphStdTime?.uph || new BigNumber(0),
      stdTime: calcUphStdTime?.standardizedTime || new BigNumber(0),
    };
  }, [
    calcMax,
    calcMin,
    calcRange,
    calcPatternDeviation,
    calcInternalMedia,
    calcUphStdTime?.uph,
    calcUphStdTime?.standardizedTime,
  ]);

  const prevRangeExceededRef = useRef<boolean | null>(null);

  useEffect(() => {
    const rangeExceeded = calculations.range.gt(3);
    if (prevRangeExceededRef.current !== rangeExceeded) {
      setValue(`WorkInstructions.${indexWorkstation}.workExceededAmplitude`, rangeExceeded);
      prevRangeExceededRef.current = rangeExceeded;
    }

    const alreadyExists = posts.includes(indexWorkstation);

    if (rangeExceeded && !alreadyExists) {
      setPosts([...posts, indexWorkstation]);
    } else if (!rangeExceeded && alreadyExists) {
      setPosts(posts.filter((id) => id !== indexWorkstation));
    }

    const fieldsToUpdate = [
      { key: `WorkInstructions.${indexWorkstation}.workMaximum` as const, value: calculations.max },
      { key: `WorkInstructions.${indexWorkstation}.workMinimum` as const, value: calculations.min },
      {
        key: `WorkInstructions.${indexWorkstation}.workAmplitude` as const,
        value: calculations.range,
      },
      {
        key: `WorkInstructions.${indexWorkstation}.workDesvPad` as const,
        value: calculations.patternDeviation,
      },
      {
        key: `WorkInstructions.${indexWorkstation}.workAverage` as const,
        value: calculations.internalMedia,
      },
      {
        key: `WorkInstructions.${indexWorkstation}.workUph` as const,
        value: calculations.uph,
      },
      {
        key: `WorkInstructions.${indexWorkstation}.workStandardTime` as const,
        value: calculations.stdTime,
      },
    ];

    fieldsToUpdate.forEach(({ key, value }) => {
      const currentValue = getValues(key);
      const current = new BigNumber(currentValue || 0).toFixed(4);
      const target = value.toFixed(4);

      if (current !== target) {
        setValue(key, target);
      }
    });
  }, [calculations, sampleFields.length, calcPatternDeviation]);

  const textAmplitudeAlert = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '.37rem', justifyContent: 'center' }}>
      <AlertCollectIcon />
      {t('collect.cards.amplitudeAlert.card')}
    </Box>
  );

  return (
    <>
      <Grid2 fontFamily="Inter" spacing={2.5} container>
        <Grid2 size={3}>
          <Grid2 fontFamily="Inter" spacing={3} container sx={{ height: '100%' }}>
            <Grid2 size={12}>
              <Resume
                color={
                  calculations.range.isGreaterThan(3)
                    ? theme.palette.warning[500]
                    : theme.palette.purple.main
                }
                text={`${t(cardWorkstationEnum.Amplitude)}`}
                value={calculations.range}
                secondText={calculations.range.isGreaterThan(3) ? textAmplitudeAlert : null}
                textColor={calculations.range.isGreaterThan(3) ? theme.palette.grey[900] : ''}
                gapItems=".5rem"
              />
            </Grid2>
          </Grid2>
        </Grid2>
        <Grid2 size={9}>
          <Grid2 fontFamily="Inter" spacing={2.5} container>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`UPH`}
                value={Number(calculations.uph.toFixed(0))}
                noDecimal
              />
            </Grid2>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`Standard Time`}
                value={calculations.stdTime}
              />
            </Grid2>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`${t(cardWorkstationEnum.Maximum)}`}
                value={calculations.max}
              />
            </Grid2>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`${t(cardWorkstationEnum.Minimum)}`}
                value={calculations.min}
              />
            </Grid2>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`${t(cardWorkstationEnum.StandardDeviation)}`}
                value={calculations.patternDeviation}
              />
            </Grid2>
            <Grid2 size={4}>
              <Resume
                color={theme.palette.primary[500]}
                text={`${t(cardWorkstationEnum.Average)}`}
                value={calculations.internalMedia}
              />
            </Grid2>
          </Grid2>
        </Grid2>
      </Grid2>
    </>
  );
}

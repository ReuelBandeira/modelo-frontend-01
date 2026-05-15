import { AlertCollectIcon } from '@/assets/icons/alertCollect';
import { Subtitles } from '@/components/Subtitles';
import { CardResume } from '@/components/UI/CardResume';
import { Table, TableProps } from '@/components/UI/Table';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { IDataCollect } from '@/interfaces/Cronoanalysis/IDataCollect';
import { AbstractSamplesValues } from '@/utils/AbstractSamplesValues';
import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
import { Box, useTheme } from '@mui/material';
import BigNumber from 'bignumber.js';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type StationDataProps = {
  dataPost: IDataCollect;
};

export const StationData = ({ dataPost }: StationDataProps) => {
  const { t, i18n } = useTranslation();
  const isPtBR = i18n.language === 'pt-BR' || i18n.language === 'pt';
  const decimalSeparator = isPtBR ? ',' : '.';
  const theme = useTheme();
  const samplesSubtitles = [
    {
      color: '#14C850',
      text: t('collect.cards.workstation.inside'),
    },
    {
      color: '#E51E2A',
      text: t('collect.cards.workstation.outside'),
    },
    { color: '#FF8200', text: `Outliers` },
  ];

  const onlyValuesSamples = AbstractSamplesValues(dataPost.samples);

  const { min, max } = CalcDisposalMedia({ values: onlyValuesSamples });
  const valuesDisposal = onlyValuesSamples.map((value) => {
    const bigValue = new BigNumber(value);
    const isDisposal = bigValue.isLessThan(min) || bigValue.isGreaterThan(max);
    return {
      value,
      isDisposal,
    };
  });

  const minOutlier = Math.min(...onlyValuesSamples);
  const maxOutlier = Math.max(...onlyValuesSamples);

  const outlierIndexes = new Set<number>();
  const firstMinIndex = onlyValuesSamples.findIndex((v) => v === minOutlier);
  const firstMaxIndex = onlyValuesSamples.findIndex(
    (v, i) => v === maxOutlier && i !== firstMinIndex
  );

  if (firstMinIndex !== -1) outlierIndexes.add(firstMinIndex);
  if (firstMaxIndex !== -1) outlierIndexes.add(firstMaxIndex);

  console.log(outlierIndexes.has(0));

  const samplesHeader = useMemo(() => {
    const list: TableProps['headers'] = valuesDisposal.map((sample, index) => ({
      children: (index + 1).toString().padStart(2, '0'),
      props: {
        align: 'right',
        sx: {
          minWidth: '6.66%',
          width: '6.66%',
          backgroundColor:
            outlierIndexes.has(index) || outlierIndexes.has(index)
              ? theme.palette.moduleIcons.iconEquipamentos
              : sample.isDisposal
                ? '#E51E2A'
                : '#14C850',
          borderBottom: 'none !important',
          borderRight: `${index !== onlyValuesSamples.length - 1 ? `2px solid ${sample.isDisposal && outlierIndexes.has(index) && index !== 0 ? '#F37079' : '#D9F9B3'} !important` : ''}`,
        },
      },
    }));
    return list;
  }, [i18n.language, dataPost]);

  const samplesData = useMemo(() => {
    const list: TableProps['data'] = [
      onlyValuesSamples.map((sample, index) => ({
        children: sample.toFixed(2).replace('.', decimalSeparator),
        props: {
          align: 'right',
          sx: {
            border: 'transparent !important',
            minWidth: '6.66%',
            width: '6.66%',
            backgroundColor: theme.palette.table?.bgTable,
            borderRight:
              index === onlyValuesSamples.length - 1 ? '' : `2px solid ${theme.palette.grey[100]} `,
          },
        },
      })),
    ];
    return list;
  }, [i18n.language, theme.palette.mode, dataPost]);

  const summariesHeader = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('study.dataCollect.calcs.averageTime'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: t('study.dataCollect.calcs.lineHc'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: t('study.dataCollect.calcs.numberPosts'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: t('study.dataCollect.calcs.efficiency'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: 'E (S)',
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: 'Yield',
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: 'Y (S)',
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: t('study.dataCollect.calcs.standardizedTime'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: 'UPH',
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: 'Standard time',
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
      {
        children: t('study.dataCollect.calcs.frequency'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%' } },
      },
    ];
    return list;
  }, [i18n.language, dataPost]);

  const sxDefault = useMemo(
    () => ({
      borderWidth: 0,
      backgroundColor: theme.palette.table?.bgTable,
      fontSize: '.875rem !important',
      color: theme.palette.table?.fontActive,
      height: '3.25rem',
    }),
    [theme.palette.mode]
  );
  const summariesData = useMemo(() => {

    const valueStdTime = Math.trunc(dataPost.workStandardTime * 100) / 100;

    const list: TableProps['data'] = [
      [
        {
          children: dataPost.workAverage.toFixed(2).replace('.', decimalSeparator),
          // children: dataPost.workAverage.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workHcLine,
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workFrequency,
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workEfficiency + '%',
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workEs.toFixed(2).replace('.', decimalSeparator),
          // children: dataPost.workEs.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workYield + '%',
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workYs.toFixed(2).replace('.', decimalSeparator),
          // children: dataPost.workYs.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workNormalizedTime.toFixed(2).replace('.', decimalSeparator),
          // children: dataPost.workNormalizedTime.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workUph.toFixed(0),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: valueStdTime.toFixed(2).replace('.', decimalSeparator),
          // children: dataPost.workStandardTime.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
        {
          children: dataPost.workFrequencyProduct,
          // children: dataPost.workStandardTime.toFixed(2),
          props: {
            align: 'right',
            sx: { ...sxDefault },
          },
        },
      ],
    ];
    return list;
  }, [i18n.language, theme.palette.mode, dataPost]);

  const textAmplitudeAlert = (
    <Box sx={{ display: 'flex', fontSize: '.75rem', alignItems: 'center', gap: '.37rem', justifyContent: 'center' }}>
      <AlertCollectIcon />
      {t('collect.cards.amplitudeAlert.card')}
    </Box>
  );

  return (
    <>
      <Subtitles title={cardWorkstationEnum.Subtitle} subtitles={samplesSubtitles} />
      <Table headers={samplesHeader} data={samplesData} />
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', gap: '.5rem', marginTop: '2rem' }}
      >
        <CardResume title={t('study.dataCollect.summaries.max')} value={dataPost.workMaximum} />
        <CardResume title={t('study.dataCollect.summaries.min')} value={dataPost.workMinimum} />
        <CardResume
          title={t('study.dataCollect.summaries.amplitude')}
          value={String(dataPost.workAmplitude).replace('.', decimalSeparator)}
          bgColor={
            dataPost.workAmplitude > 3
              ? theme.palette.warning[500]
              : '#5000BE'
          }
          fontColor={dataPost.workAmplitude > 3 ? theme.palette.grey[900] : ''}
          textFooter={dataPost.workAmplitude > 3 ? textAmplitudeAlert : null}
        />
        <CardResume
          title={t('study.dataCollect.summaries.devPad')}
          value={dataPost.workDesvPad.toFixed(2).replace('.', decimalSeparator)}
        />
        <CardResume
          title={t('study.dataCollect.summaries.media')}
          value={dataPost.workAverage.toFixed(2).replace('.', decimalSeparator)}
        />
      </Box>
      <Box sx={{ marginTop: '1rem' }}>
        <Table headers={summariesHeader} data={summariesData} />
      </Box>
    </>
  );
};

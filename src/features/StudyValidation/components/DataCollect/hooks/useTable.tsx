import { TableProps } from '@/components/UI/Table';
import { CalcDisposalMedia } from '@/utils/CalcDisposalMedia';
import { SxProps, useTheme } from '@mui/material';
import { Theme } from '@mui/system';
import BigNumber from 'bignumber.js';
import { useTranslation } from 'react-i18next';

export function useTable() {
  const { t } = useTranslation();
  const theme = useTheme();
  function handleSamplesHeader(samples: number[], samplesPart: number): TableProps['headers'] {
    const { min, max } = CalcDisposalMedia({values: samples});
    return samples.map((sample, index) => ({
      children: `Amostra ${(index+1+(samplesPart*10)).toString().padStart(2, '0')}`,
      props: {
        bgColor: new BigNumber(sample) > min && new BigNumber(sample) < max ? 'green' : 'red',
      },
    }));
  }

  function handleSamplesBody(samples: any[]): TableProps['data'] {
    return [
      samples.map((sample, index) => ({
        children: sample,
        props: {
          align: 'right',
          sx: {
            backgroundColor: theme.palette.table?.bgTable,
            borderRight:
              index === samples.length - 1
                ? ''
                : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
          },
        },
      })),
    ];
  }

  function handleOthersHeader(): TableProps['headers'] {
    const props: SxProps<Theme> = {  };
    return [
      {
        children: t('collect.cards.workstation.timeSummary.averageTime'),
        props: { align: 'right', sx: { width: 130, maxWidth: 130, ...props } },
      },
      {
        children: t('study.dataCollect.calcs.lineHc'),
        props: { align: 'right', sx: { width: 90, maxWidth: 90, ...props } },
      },
      {
        children: t('study.dataCollect.calcs.numberPosts'),
        props: { align: 'right', sx: { width: 100, maxWidth: 100, ...props } },
      },
      {
        children: t('study.dataCollect.calcs.efficiency'),
        props: { align: 'right', sx: { width: 110, maxWidth: 110, ...props } },
      },
      { children: 'E (S)', props: { align: 'right', sx: { width: 90, maxWidth: 90, ...props } } },
      { children: 'Yield', props: { align: 'right', sx: { width: 100, maxWidth: 100, ...props } } },
      { children: 'Y (S)', props: { align: 'right', sx: { width: 90, maxWidth: 90, ...props } } },
      {
        children: t('study.dataCollect.calcs.standardizedTime'),
        props: { align: 'left', sx: { width: 160, maxWidth: 160, ...props } },
      },
      { children: 'UPH', props: { align: 'right', sx: { width: 90, maxWidth: 90, ...props } } },
      {
        children: 'Standard time',
        props: { align: 'right', sx: { width: 150, maxWidth: 150, ...props } },
      },
      {
        children: t('study.dataCollect.calcs.frequency'),
        props: { align: 'right', sx: { width: '10%', maxWidth: '10%', ...props } },
      },
    ];
  }

  function splitArrayIntoChunks<T>(array: T[]) {
    const chunkedArray = [];

    for (let i = 0; i < array.length; i += 10) {
      chunkedArray.push(array.slice(i, i + 10));
    }

    return chunkedArray;
  }

  return {
    handleSamplesHeader,
    handleSamplesBody,
    handleOthersHeader,
    splitArrayIntoChunks,
  };
}

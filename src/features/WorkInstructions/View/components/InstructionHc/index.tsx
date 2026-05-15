import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { WorkstationTableHeaderHcEnum } from '@/features/WorkInstructions/Form/enums';
import { WorkInstructionResponse } from '@/features/WorkInstructions/types';
import { Box, SxProps, useTheme } from '@mui/material';
import { Theme } from '@mui/system';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

export interface InstructionHcViewProps {
  data: WorkInstructionResponse | undefined;
  isLoading: boolean;
}

export const InstructionHcView = ({ data, isLoading }: InstructionHcViewProps) => {
  const { i18n, t } = useTranslation();
  const theme = useTheme();
  const sumTotalHc =
    (Number(data?.worHcMonitor) || 0) +
    (Number(data?.worHcSupport) || 0) +
    (Number(data?.worHcLineSupply) || 0) +
    (Number(data?.worHcAreakit) || 0) +
    (Number(data?.worTotalLinerHc) || 0);
  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: t(WorkstationTableHeaderHcEnum.Monitor),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
      {
        children: t(WorkstationTableHeaderHcEnum.Support),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
      {
        children: t(WorkstationTableHeaderHcEnum.LineSupply),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
      {
        children: t(WorkstationTableHeaderHcEnum.AreaKit),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
      {
        children: t(WorkstationTableHeaderHcEnum.TotalLineHc),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
      {
        children: t(WorkstationTableHeaderHcEnum.TotalHc),
        props: {
          align: 'right',
          sx: { width: '21.625rem !important', maxWidth: '21.625rem !important', ...sxDefault },
        },
      },
    ];
    return list;
  }, [i18n.language]);

  const tableData = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      backgroundColor: theme.palette.default.whiteBlack,
    };
    const list: TableProps['data'] = [
      [
        {
          children: data?.worHcMonitor,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderBottomLeftRadius: '8px',
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worHcSupport,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worHcLineSupply,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worHcAreakit,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worTotalLinerHc,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
            },
          },
        },
        {
          children: sumTotalHc,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
            },
          },
        },
      ],
    ];
    return list;
  }, [data]);

  return (
    <Card title={t(WorkstationTableHeaderHcEnum.Title)}>
      <Box
        sx={{
          boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
        }}
      >
        <Table headers={headers} data={tableData} isLoading={isLoading} />
      </Box>
    </Card>
  );
};

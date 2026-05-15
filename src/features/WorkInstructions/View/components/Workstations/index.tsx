import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import {
  WorkstationTableHeaderWorkstationsEnum,
  WorkstationTitleWorkstationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';
import { InstructionsListEmptyWorkstations } from '@/features/WorkInstructions/View/components/Workstations/EmptyList';
import { Box, SxProps, useTheme } from '@mui/material';
import { Theme } from '@mui/system';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

export interface WorkstationsViewProps {
  data: WorkInstructionResponse | undefined;
  isLoading: boolean;
}

export function WorkstationsView({ data, isLoading }: WorkstationsViewProps) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.Position),
        props: { align: 'left', sx: { width: '115px', maxWidth: '115px', ...sxDefault } },
      },
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.Activity),
        props: { align: 'left', sx: { width: '199px', maxWidth: '199px', ...sxDefault } },
      },
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.Description),
        props: { align: 'left', sx: { width: '448px', maxWidth: '448px', ...sxDefault } },
      },
      // {
      //   children: t(WorkstationTableHeaderWorkstationsEnum.HC),
      //   props: { align: 'left', sx: { width: '180px', maxWidth: '180px', ...sxDefault } },
      // },
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.Efficiency) + `${' %'}` ,
        props: { align: 'right', sx: { width: '177px', maxWidth: '177px', ...sxDefault } },
      },
      {
        children: 'Yield %',
        props: { align: 'right', sx: { width: '173px', maxWidth: '173px', ...sxDefault } },
      },
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.LineHc),
        props: { align: 'right', sx: { width: '194px', maxWidth: '194px', ...sxDefault } },
      },
      {
        children: t(WorkstationTableHeaderWorkstationsEnum.Frequency),
        props: { align: 'right', sx: { width: '190px', maxWidth: '190px', ...sxDefault } },
      },
    ];
    return list;
  }, [i18n.language]);

  const tableData = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      backgroundColor: theme.palette.default.whiteBlack,
    };
    if (data && data.worInsWorkstations.length === 0 && !isLoading) {
      return [
        [
          {
            children: '',
            props: { sx: { backgroundColor: '#F6F6F6' } },
          },
        ],
      ] as TableProps['data'];
    }

    const list: TableProps['data'] = data
      ? data?.worInsWorkstations.map((workInstruction, index) => [
          {
            children: `P${workInstruction.worPosition.toString().padStart(2, '0')}`,
            props: {
              align: 'left',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderBottomLeftRadius: index === data?.worInsWorkstations.length - 1 ? '8px' : '',
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.activity.activityName,
            props: {
              align: 'left',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.worDescription,
            props: {
              align: 'left',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.workEfficiency + ' %',
            props: {
              align: 'right',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.workYield + ' %',
            props: {
              align: 'right',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.worHcLine,
            props: {
              align: 'right',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
              },
            },
          },
          {
            children: workInstruction.worFrequency,
            props: {
              align: 'right',
              sx: {
                ...sxDefault,
                borderBottom:
                  index === data?.worInsWorkstations.length - 1
                    ? ''
                    : `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
                borderBottomRightRadius: index === data?.worInsWorkstations.length - 1 ? '8px' : '',
              },
            },
          },
        ])
      : [];
    return list;
  }, [data, theme]);

  const skeleton = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      backgroundColor: '#F4F4F4',
      height: '2.625rem',
    };
    const list: TableProps['skeleton'] = {
      rows: 2,
      columns: [
        {
          skeletonProps: { width: '75px', height: '1rem' },
          cellProps: {
            sx: {
              ...sxDefault,
              borderBottomLeftRadius: '8px',
              borderRight: '2px solid #E7E7E7',
            },
          },
        },
        {
          skeletonProps: { width: '75px', height: '1rem' },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '400px', height: '1rem' },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '75px', height: '1rem', sx: { marginLeft: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '75px', height: '1rem', sx: { marginLeft: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderBottomRightRadius: '8px' },
          },
        },
      ],
    };
    return list;
  }, []);

  return (
    <Card title={WorkstationTitleWorkstationsEnum.Title} wrapperStyles={{ marginBottom: '1rem' }}>
      <Box sx={{ boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)' }}>
        <Table
          headers={headers}
          data={tableData}
          skeleton={skeleton}
          isLoading={isLoading}
          empty={
            data && data.worInsWorkstations.length === 0 && !isLoading ? (
              <InstructionsListEmptyWorkstations />
            ) : undefined
          }
        />
      </Box>
    </Card>
  );
}

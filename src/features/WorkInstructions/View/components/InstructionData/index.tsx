import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import {
  DataLabelsEnum,
  DataTitleEnum,
  WorkstationTableHeaderWorkstationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';
import { Box, FormHelperText, Grid2, SxProps, TextField, useTheme } from '@mui/material';
import { Theme } from '@mui/system';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

export interface InstructionDataViewProps {
  data: WorkInstructionResponse | undefined;
  isLoading: boolean;
  id?: number;
}

export function InstructionDataView({ data, isLoading, id }: InstructionDataViewProps) {
  const { i18n, t } = useTranslation();
  const theme = useTheme();
  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: t(DataLabelsEnum.Product),
        props: { align: 'left', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: 'BU',
        props: { align: 'left', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t(DataLabelsEnum.DocumentNumber),
        props: { align: 'right', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t(TablesEnum.ITReview),
        props: { align: 'right', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t(DataLabelsEnum.LineType),
        props: { align: 'left', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      // {
      //   children: t(DataLabelsEnum.Description),
      //   props: { align: 'left', sx: { width: '784px', maxWidth: '784px', ...sxDefault } },
      // },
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
          children: `${data?.worInsProduct.proCode} - ${data?.worInsProduct.proName}`,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderBottomLeftRadius: '8px',
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children:
            data?.worInsProduct.businessUnit?.busAcronym +
            '-' +
            data?.worInsProduct.businessUnit?.busName,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worInsDocNumber,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worInsReviewNumber,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: data?.worInsLineType.linTypName,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderBottomRightRadius: '8px',
              paddingBlock: '5px !important',
            },
          },
        },
        // {
        //   children: data?.worInsDescription,
        //   props: {
        //     align: 'left',
        //     sx: { ...sxDefault, borderBottomRightRadius: '8px', paddingBlock: '5px !important' },
        //   },
        // },
      ],
    ];
    return list;
  }, [data, theme]);

  const skeleton = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      backgroundColor: '#F4F4F4',
      height: '2.625rem',
    };
    const list: TableProps['skeleton'] = {
      rows: 1,
      columns: [
        {
          skeletonProps: { width: '100px', height: '1rem' },
          cellProps: {
            sx: {
              ...sxDefault,
              borderBottomLeftRadius: '8px',
              borderRight: '2px solid #E7E7E7',
            },
          },
        },
        {
          skeletonProps: { width: '200px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '160px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '160px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '300px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: {
            sx: { ...sxDefault, borderBottomRightRadius: '8px' },
          },
        },
      ],
    };
    return list;
  }, []);

  return (
    <Card title={DataTitleEnum.Title}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
        }}
      >
        <Box
          sx={{
            boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
          }}
        >
          <Table
            noMargimTop
            headers={headers}
            data={tableData}
            skeleton={skeleton}
            isLoading={isLoading}
          />
        </Box>
        <SecondaryProduct idWorkInstruction={id} />
        {data?.worInsDescription && (
          <TextField
            fullWidth
            id="description-input"
            value={data?.worInsDescription}
            label={t(WorkstationTableHeaderWorkstationsEnum.Description)}
            multiline
            rows={3}
            variant="outlined"
            inputProps={{
              maxLength: 250,
            }}
            disabled
            helperText={
              <>
                <FormHelperText>
                  <Grid2 container spacing={4} sx={{ flexGrow: -1 }}>
                    <Grid2 size={12} sx={{ textAlign: 'right' }}>
                      {`${data?.worInsDescription.length}/${250}`}
                    </Grid2>
                  </Grid2>
                </FormHelperText>
              </>
            }
          />
        )}
      </Box>
    </Card>
  );
}

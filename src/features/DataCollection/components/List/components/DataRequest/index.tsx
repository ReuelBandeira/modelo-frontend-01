import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { ModalFormEnum } from '@/features/Requests/enums';
import { Theme } from '@emotion/react';
import { Box, FormHelperText, Grid2, SxProps, TextField, useTheme } from '@mui/material';
import dayjs from 'dayjs';
import { useMemo } from 'react';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

export interface DataRequestProps {
  data: GetCronoanalysisContent | undefined;
}

export function DataRequest({ data }: DataRequestProps) {
  const { i18n, t } = useTranslation();
  const theme = useTheme();

  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: t('collect.cards.dataRequest.product'),
        props: { align: 'left', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t('collect.cards.dataRequest.workInstruction'),
        props: { align: 'right', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t('collect.cards.dataRequest.cronoReview'),
        props: { align: 'right', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t('collect.cards.dataRequest.cronoRequest'),
        props: { align: 'left', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
      {
        children: t('collect.cards.dataRequest.cronoDeadline'),
        props: { align: 'right', sx: { width: '220px', maxWidth: '220px', ...sxDefault } },
      },
    ];
    return list;
  }, [t, i18n.language]);

  const tableData = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      backgroundColor: theme.palette.default.whiteBlack,
    };
    const list: TableProps['data'] = [
      [
        {
          children: `${data?.product.proCode} - ${data?.product.proName}`,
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
          children: data?.user.keyUseName,
          props: {
            align: 'left',
            sx: {
              ...sxDefault,
              borderRight: `0.0625rem solid ${theme.palette.table?.dividerTable} !important`,
            },
          },
        },
        {
          children: `${dayjs(data?.cronDeadLine).format('DD/MM/YYYY')}`,
          props: {
            align: 'right',
            sx: {
              ...sxDefault,
              borderBottomRightRadius: '8px',
              paddingBlock: '5px !important',
            },
          },
        },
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
    <Card title={t('collect.cards.dataRequest.title')}>
      <Box
        sx={{
          boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12)',
        }}
      >
        <Table noMargimTop headers={headers} data={tableData} skeleton={skeleton} />
      </Box>
      <Box sx={{marginTop:'2rem'}}>
        {data?.cronWorkstationId && data?.cronWorkstationId > 0 && (
          <SecondaryProduct idWorkInstruction={data?.cronWorkstationId} />
        )}
      </Box>
      <Grid2 size={12} sx={{marginTop:'2rem'}}>
        <Controller
          name="cronDescription"
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              fullWidth
              disabled={true}
              id="description-input"
              value={data?.cronDescription || ''}
              label={t(ModalFormEnum.LabelDescriptionRequest)}
              multiline
              rows={3}
              variant="outlined"
              inputProps={{
                maxLength: 250,
              }}
              helperText={
                <>
                  <FormHelperText>
                    <Grid2 container spacing={4} sx={{ flexGrow: 1 }}>
                      <Grid2 size={6} sx={{ textAlign: 'left' }}>
                        {!!fieldState.error && t(fieldState.error?.message as string)}
                      </Grid2>
                      <Grid2 size={6} sx={{ textAlign: 'right' }}>
                        {`${data?.cronDescription?.length}/${250}`}
                      </Grid2>
                    </Grid2>
                  </FormHelperText>
                </>
              }
            />
          )}
        />
      </Grid2>
    </Card>
  );
}

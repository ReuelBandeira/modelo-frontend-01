import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { Card } from '@/components/UI/Card';
import { Table, TableProps } from '@/components/UI/Table';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { ModalFormEnum } from '@/features/Requests/enums';
import { StudyResponse } from '@/features/StudyValidation/components/Study/types/study';
import { DataStudyEnum, TableStudyEnum } from '@/features/StudyValidation/enums/headers';
import { Theme } from '@emotion/react';
import {
  Box,
  FormHelperText,
  Grid2,
  SxProps,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import dayjs from 'dayjs';
// import dayjs from 'dayjs';
import { useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

interface StudyValidationRequestDataProps {
  data: StudyResponse | undefined;
  isLoading: boolean;
  isStatus: boolean | undefined;
  accordionPreview?: boolean; 
}

export function StudyValidationRequestData({
  data,
  isLoading,
  isStatus,
  accordionPreview,
}: StudyValidationRequestDataProps) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const { control } = useForm();

  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
    const list: TableProps['headers'] = [
      {
        children: `${t(TableStudyEnum.ProductCode)}`,
        props: { align: 'left', sx: { width: '294.04px', maxWidth: '294.04px', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.WorkInstruction)}`,
        props: { sx: { width: '335.39px', maxWidth: '335.39px', ...sxDefault } },
      },
      {
        children: `${t(TablesEnum.ITReview)}`,
        props: { sx: { width: '223.04px', maxWidth: '223.04px', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.Owner)}`,
        props: { align: 'left', sx: { width: '451.04px', maxWidth: '451.04px', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.Responsible)}`,
        props: { align: 'left', sx: { width: '451.04px', maxWidth: '451.04px', ...sxDefault } },
      },
    ];
    if (!isStatus) {
      list.push(
        {
          children: `${t(TableStudyEnum.Validation)}`,
          props: { align: 'left', sx: { width: '451.04px', maxWidth: '451.04px', ...sxDefault } },
        },
        {
          children: `${t(TableStudyEnum.ValidationDate)}`,
          props: { sx: { width: '223.04px', maxWidth: '223.04px', ...sxDefault } },
        }
      );
    }
    return list;
  }, [t, isStatus]);

  const tableData = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      // backgroundColor: theme.palette.initial?.bgScreem,
      fontSize: '.875rem !important',
      color: theme.palette.table?.fontActive,
      height: '2.625rem',
    };

    const list: TableProps['data'][number] = [
      {
        children: (
          <Tooltip title={data?.cronProduct} arrow>
            <Typography
              noWrap
              sx={{
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: '10rem',
                fontSize: '0.875rem !important',
              }}
            >
              {data?.cronProduct}
            </Typography>
          </Tooltip>
        ),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: data?.worInsDocNumber,
        props: { align: 'right', sx: { ...sxDefault } },
      },
      {
        children: data?.worInsReviewNumber,
        props: { align: 'right', sx: { ...sxDefault } },
      },
      {
        children: data?.cronoanalysisRequestDto?.owner?.keyUseName,
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: data?.cronoanalysisRequestDto?.user?.keyUseName,
        props: { align: 'left', sx: { ...sxDefault } },
      },
    ];
    if (!isStatus) {
      list.push(
        {
          children: data?.cronoanalysisRequestDto?.approver?.keyUseName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: `${dayjs(data?.cronoanalysisRequestDto?.cronDateApproval).format(i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY')}`,
          props: { align: 'right', sx: { ...sxDefault, borderBottomRightRadius: '8px' } },
        }
      );
    }
    return [list];
  }, [data, isStatus, theme.palette.mode, i18n.language]);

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
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          skeletonProps: { width: '120px', height: '1rem', sx: { marginInline: 'auto' } },
          cellProps: { sx: { ...sxDefault, borderBottomRightRadius: '8px' } },
        },
      ],
    };
    return list;
  }, []);

  const content = (
    <>
      <Box
        sx={{
          boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important',
        }}
      >
        <Table headers={headers} data={tableData} skeleton={skeleton} isLoading={isLoading} />
      </Box>

      <Box sx={{ marginTop: '2rem' }}>
        {data?.cronoanalysisRequestDto?.cronWorkstationId &&
          data?.cronoanalysisRequestDto?.cronWorkstationId > 0 && (
            <SecondaryProduct
              idWorkInstruction={data?.cronoanalysisRequestDto?.cronWorkstationId}
            />
          )}
      </Box>

      <Grid2 size={12} sx={{ marginTop: '2rem' }}>
        <Controller
          name="cronDescription"
          control={control}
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
              }
            />
          )}
        />
      </Grid2>
    </>
  );

  return (
    <Box>
      {!accordionPreview ? <Card title={t(DataStudyEnum.Title)}>{content}</Card> : <Card accordion={false} title={t(DataStudyEnum.Title)}>{content}</Card>}
    </Box>
  );
}

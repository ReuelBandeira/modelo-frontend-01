import { Table, TableProps } from '@/components/UI/Table';
import { GetFilial } from '@/features/Filials/services/get-filial';
import { GetResponsible } from '@/features/Responsibles/services/get-responsible';
import { Theme } from '@emotion/react';
import { Box, SxProps, Tooltip, Typography, useTheme } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { Card } from '@/components/UI/Card';
import { useTranslation } from 'react-i18next';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { TableStudyEnum } from '@/features/StudyValidation/enums/headers';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';

type Props = {
  cronoReq: GetCronoanalysisContent;
  isLoading: boolean;
};

export function ViewRequestTable({ cronoReq, isLoading }: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const { data: resultFilial } = useQuery({
    queryKey: ['Filial-One'],
    queryFn: () => GetFilial({ id: cronoReq.cronCenterId }),
    enabled: !!cronoReq,
  });

  // const { data: resultProduct } = useQuery({
  //   queryKey: ['Product-One'],
  //   queryFn: () => GetProduct({ id: cronoReq.cronProductId }),
  //   enabled: !!cronoReq,
  // });

  const { data: resultResponsible } = useQuery({
    queryKey: ['Responsible-One'],
    queryFn: () => GetResponsible({ id: cronoReq.cronUserId }),
    enabled: !!cronoReq,
  });

  const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };
  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: `${t(TableStudyEnum.ProductCode)}`,
        props: { align: 'left', sx: { width: '294.04px', maxWidth: '294.04px', ...sxDefault } },
      },
      {
        children: `${t(TableStudyEnum.WorkInstruction)}`,
        props: { align: 'right', sx: { width: '335.39px', maxWidth: '335.39px', ...sxDefault } },
      },
      {
        children: `${t(TablesEnum.ITReview)}`,
        props: { align: 'right', sx: { width: '223.04px', maxWidth: '223.04px', ...sxDefault } },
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
    return list;
  }, [i18n.language]);

  const tableCron = useMemo(() => {
    const sxDefault: SxProps<Theme> = {
      borderWidth: 0,
      // backgroundColor: theme.palette.initial?.bgScreem,
      fontSize: '.875rem !important',
      color: theme.palette.table?.fontActive,
      height: '2.625rem',
    };
    const list: TableProps['data'] = [
      [
        {
          children: (
            <Tooltip title={cronoReq.product.proDescription} arrow>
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
                {cronoReq.product.proCode + '-' + cronoReq.product.proName}
              </Typography>
            </Tooltip>
          ),
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: cronoReq.worInsDocNumber,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cronoReq.worInsReviewNumber,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cronoReq.owner.keyUseName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: cronoReq.user.keyUseName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [cronoReq, resultFilial, resultResponsible, theme.palette.mode]);

  return (
    <Card title={t('study.data.title')}>
      <Box sx={{ boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important' }}>
        <Table headers={headersCron} data={tableCron} isLoading={isLoading} />
      </Box>
    </Card>
  );
}

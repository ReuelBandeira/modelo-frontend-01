import { Table, TableProps } from '@/components/UI/Table';
import { GetRequestContent } from '@/features/Requests/types/requests';
import { Theme } from '@emotion/react';
import { Box, SxProps, useTheme } from '@mui/material';
import { useMemo } from 'react';
import { Card } from '@/components/UI/Card';
import { useQuery } from '@tanstack/react-query';
import { GetTurn } from '@/features/Turns/services/get-turn';
import { useTranslation } from 'react-i18next';

type Props = {
  cronoColl: GetRequestContent | undefined;
  isLoading: boolean;
};

export function ViewCollectTable({ cronoColl, isLoading }: Props) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const { data: resultTurn } = useQuery({
    queryKey: ['Turn-One'],
    queryFn: () => GetTurn({ id: cronoColl?.cronTurnId || 0 }),
    enabled: !!cronoColl,
  });

  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('collect.cards.dataCollect.studyOver'),
        props: { align: 'left', sx: { width: '8.8125rem', maxWidth: '8.8125rem' } },
      },
      {
        children: t('collect.cards.dataCollect.shift'),
        props: { align: 'right', sx: { width: '24.625rem', maxWidth: '24.625rem' } },
      },
      {
        children: t('collect.cards.dataCollect.studyReview'),
        props: { align: 'right', sx: { width: '14.1875rem', maxWidth: '14.1875rem' } },
      },
    ];
    return list;
  }, [i18n.language]);

  const sxDefault: SxProps<Theme> = {
    borderWidth: 0,
    // backgroundColor: theme.palette.initial?.bgScreem,
    fontSize: '.875rem !important',
    color: theme.palette.table?.fontActive,
    height: '3.25rem',
  };
  const tableCron = useMemo(() => {
    const list: TableProps['data'] = [
      [
        {
          children: cronoColl?.cronStudyConducted,
          props: {
            align: 'left',
            sx: { ...sxDefault },
          },
        },
        {
          children: resultTurn?.shiId === 1 ? '' : resultTurn?.shiName,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cronoColl?.cronStudyReview,
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [cronoColl, resultTurn, theme.palette.mode]);

  return (
    <Card title={t('collect.cards.dataCollect.title')}>
      <Box sx={{ boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important' }}>
        <Table headers={headersCron} data={tableCron} isLoading={isLoading} />
      </Box>
    </Card>
  );
}

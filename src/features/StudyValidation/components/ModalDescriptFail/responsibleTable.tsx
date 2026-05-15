import { Table, TableProps } from '@/components/UI/Table';
import { TableStudyEnum } from '@/features/StudyValidation/enums/headers';
import { Box, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

type Props = {
  isLoading: boolean;
  cronUserName: string;
};

export function ResponsibleTable({ isLoading, cronUserName }: Props) {
  const { t } = useTranslation();
  const theme = useTheme();

  const headers: TableProps['headers'] = [
    {
      children: `${t(TableStudyEnum.Responsible)}`,
      props: {
        align: 'left',
        sx: {
          width: '100%',
          fontWeight: 'bold',
          fontSize: '0.875rem',
          paddingBlock: '0.625rem !important',
        },
      },
    },
  ];

  const data: TableProps['data'] = [
    [
      {
        children: (
          <Typography sx={{ fontSize: '0.875rem' }}>
            {cronUserName ?? 'Carregando...'}
          </Typography>
        ),
        props: {
          align: 'left',
          sx: {
            fontSize: '0.875rem',
            color: theme.palette.table?.fontActive,
            height: '2.625rem',
          },
        },
      },
    ],
  ];

  return (
    <Box sx={{ boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.12) !important' }}>
        <Table headers={headers} data={data} isLoading={isLoading} />
    </Box>
  );
}

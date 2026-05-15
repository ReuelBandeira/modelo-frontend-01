import { Table, TableProps } from '@/components/UI/Table';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { Box, SxProps, TableCellProps, Theme } from '@mui/material';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface AvNavTableProps {
  result: IAvnavListResponse | null;
  source?: any;
  isLoading: boolean;
  i18nLanguage?: string;
}

export const AvNavTableHeader = ({ result, isLoading, i18nLanguage }: AvNavTableProps) => {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();

  function handleRedirectViewStudyValidation(cronId: number) {
    navigate(`/cronoanalysis/study-validation/cronid=${cronId}/mode=view`, {
      state: { cronId: cronId, mode: 'view', previousPath: location.pathname },
    });
  }

  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };

    return [
      {
        children: t('avnav.list.table.idAvNav'),
        props: { align: 'left' as TableCellProps['align'], sx: sxDefault },
      },
      {
        children: t('avnav.list.table.idCrono'),
        props: { align: 'left' as TableCellProps['align'], sx: sxDefault },
      },
      {
        children: t('avnav.list.table.workInstruction'),
        props: { align: 'left' as TableCellProps['align'], sx: sxDefault },
      },
      {
        children: t('avnav.list.table.workplace'),
        props: { align: 'left' as TableCellProps['align'], sx: sxDefault },
      },
      {
        children: t('avnav.list.table.owner'),
        props: { align: 'left' as TableCellProps['align'], sx: sxDefault },
      },
    ] as TableProps['headers'];
  }, [t, i18nLanguage]);

  const tableData = useMemo(() => {
    if (!result) return [];

    return [
      [
        { children: result.id, props: { align: 'left' as TableCellProps['align'] } },
        {
          children:
              <Box
                sx={{
                  cursor: 'pointer',
                  color: 'primary.main',
                  textDecoration: 'underline',
                  '&:hover': { opacity: 0.7 },
                }}
                onClick={() => handleRedirectViewStudyValidation(result.cronId)}   
              >
                {result.cronId}
              </Box>,
           
          props: { align: 'left' as TableCellProps['align'] },
        },
        {
          children: result.configWorkInstruction?.worInsDocNumber,
          props: { align: 'left' as TableCellProps['align'] },
        },
        {
          children: result.workInstruction?.workName,
          props: { align: 'left' as TableCellProps['align'] },
        },
        {
          children: result.createdBy,
          props: { align: 'left' as TableCellProps['align'] },
        },
      ],
    ];
  }, [result, t, i18nLanguage]);

  return (
    <Box
      style={{
        boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        overflow: 'hidden',
      }}
    >
      <Table headers={headers} data={tableData} isLoading={isLoading} />
    </Box>
  );
};

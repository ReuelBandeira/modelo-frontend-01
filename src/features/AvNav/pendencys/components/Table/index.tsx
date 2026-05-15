import { Table, TableProps } from '@/components/UI/Table';
import { SxProps, TableCellProps } from '@mui/material';
import { Theme } from '@mui/system';
import { useMemo } from 'react';
import { MenuActions } from '@/components/UI/MenuActions';
import type { Actions, MenuIconActions } from '@/components/UI/MenuActions';
import { useTranslation } from 'react-i18next';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusRegistersEnum } from '@/enums/status';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

interface AvNavTableProps {
  result: {
    data: any[];
    count: number;
    limit: number;
    page: number;
  } | null;
  isLoading: boolean;
  onPaginate: (pageIndex: number) => void;
  onPerPage: (event: any) => void;
  onRedirect: (cronId: number, workId: number, avnavId: number, mask: number) => void;
  i18nLanguage: string;
}

export const AvNavTable = ({
  result,
  isLoading,
  onPaginate,
  onPerPage,
  i18nLanguage,
}: AvNavTableProps) => {
  const { t, i18n } = useTranslation();
  const navigate = useSafeNavigate()

  const STATUS_AVNAV_REGISTERS: Record<AvNavStatusRegistersEnum, string> = {
    [AvNavStatusRegistersEnum.Pending]: t('avnav.status.pending'),
    [AvNavStatusRegistersEnum.InDelay]: t('avnav.status.inDelay'),
    [AvNavStatusRegistersEnum.Done]: t('avnav.status.done'),
    [AvNavStatusRegistersEnum.Obsolete]: t('avnav.status.obsolete'),
    [AvNavStatusRegistersEnum.Canceled]: t('avnav.status.cancelled'),
  } as const;

  const formatDate = (isoString: string) => {
    try {
      const dt = new Date(isoString);
      return i18n.language === 'pt-BR'
        ? dt.toLocaleDateString('pt-BR')
        : dt.toLocaleDateString('en-US');
    } catch {
      return isoString;
    }
  };
  
  const headers = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };

    const list: TableProps['headers'] = [
      {
        children: t('avnav.list.table.idCrono'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.idAvNav'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.workInstruction'),
        props: { align: 'center', sx: { width: '15%', maxWidth: '15%',...sxDefault } },
      },
      {
        children: t('avnav.list.table.post'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      // {
      //   children: t('avnav.list.table.responsible'),
      //   props: { align: 'center', sx: { ...sxDefault } },
      // },
      {
        children: t('avnav.list.table.createAt'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.actionPlan'),
        props: { align: 'center', sx: { width: '15%', maxWidth: '15%', ...sxDefault } },
      },
      {
        children: t('avnav.list.table.status'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.actions.name'),
        props: { align: 'center', sx: {...sxDefault } },
      },
    ];

    return list;
  }, [i18nLanguage]);

  const tableData = useMemo(() => {
    if (!result) return [];

    return result.data.map((avnav) => [
      { children: avnav.avNav.cronId, props: { align: 'left' } as TableCellProps },
      { children: avnav.avNav.id, props: { align: 'left' } as TableCellProps },
      { children: avnav.configWorkInstruction.worInsDocNumber, props: { align: 'left' } as TableCellProps },
      { children: avnav.workInstruction.workName, props: { align: 'left' } as TableCellProps },
      // { children: avnav.avNav.createdBy, props: { align: 'left' } as TableCellProps },
      { children: formatDate(avnav.avNav.createdAt), props: { align: 'left' } as TableCellProps },
      { children: `${avnav.avNav.actionsCompletedCount}/${avnav.avNav.actionsTotalCount} concluído(s)`, props: { align: 'left' } as TableCellProps },
      {
        children: (
          <Tag $status={avnav?.itemPending?.status as unknown as AvNavStatusRegistersEnum} $mode="avnav-registers">
            {STATUS_AVNAV_REGISTERS[avnav?.itemPending?.status as unknown as AvNavStatusRegistersEnum]}
          </Tag>
        ),
        props: { align: 'left' } as TableCellProps,
      },
      {
        children: (() => {
          const allActions: Actions[] = [
            {
              name: t('avnav.pendency.performActions'),
              onClick: () => {navigate(`/avnav/perform/?avnavId=${avnav.avNav.id}`)},
              icon: 'edit' as MenuIconActions,
            },
          ];

          let actionsToShow = allActions;

          return <MenuActions actions={actionsToShow} />;
        })(),
      },
    ]);
  }, [result, i18nLanguage]);

  return (
    <Table
      headers={headers}
      data={tableData}
      isLoading={isLoading}
      pagination={
        result && result.data.length > 0
          ? {
              rowsPerPageOptions: [10, 15, 20, 25],
              onRowsPerPageChange: onPerPage,
              count: result.count,
              rowsPerPage: result.limit,
              page: result.page,
              onPageChange: (_, page) => onPaginate(page),
            }
          : undefined
      }
    />
  );
};

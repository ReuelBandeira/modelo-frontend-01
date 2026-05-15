import { Table, TableProps } from '@/components/UI/Table';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { SxProps, TableCellProps } from '@mui/material';
import { Theme } from '@mui/system';
import { useMemo } from 'react';
import { MenuActions } from '@/components/UI/MenuActions';
import type { Actions, MenuIconActions } from '@/components/UI/MenuActions';
import { useTranslation } from 'react-i18next';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusEnum } from '@/enums/status';
import { alert } from '@/store/alert';
import { saveChronoStudy } from '@/services/AvNav/put-chronoanalysis-study';
import { useQueryClient } from '@tanstack/react-query';

interface AvNavTableProps {
  result: {
    data: IAvnavListResponse[];
    count: number;
    limit: number;
    page: number;
  } | null;
  isLoading: boolean;
  onPaginate: (pageIndex: number) => void;
  onPerPage: (event: any) => void;
  onRedirect: (avnavId: number, typeAction: string, workId?: number) => void;
  i18nLanguage: string;
  onRefetch: () => void;
}

export const AvNavTable = ({
  result,
  isLoading,
  onPaginate,
  onPerPage,
  onRedirect,
  i18nLanguage,
  onRefetch,
}: AvNavTableProps) => {
  const { t, i18n } = useTranslation();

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

  const queryClient = useQueryClient();

  const STATUS_AVNAV: Record<AvNavStatusEnum, string> = {
    [AvNavStatusEnum.Draft]: t('avnav.status.draft'),
    [AvNavStatusEnum.InProgress]: t('avnav.status.inProgress'),
    [AvNavStatusEnum.Completed]: t('avnav.status.completed'),
    [AvNavStatusEnum.Canceled]: t('avnav.status.cancelled'),
    [AvNavStatusEnum.Obsolete]: t('avnav.status.obsolete'),
  } as const;

  const changeStatusAvnav = async (avnavId: number) => {
    const statusCancel = 4;

    const resp = await saveChronoStudy({
      avnavId,
      status: statusCancel,
    });

    return resp.data;
  };

  const handleCancel = (id: number) => {
    alert.confirm(
      t('avnav.alerts.cancel.turnCancel.cancel'),
      t('avnav.alerts.cancel.turnCancel.all'),
      async () => {
        await changeStatusAvnav(id);
        queryClient.invalidateQueries({ queryKey: ['avnav-list'] });
        onRefetch();
      },
      () => {},
      { cancelText: t('avnav.alerts.cancel.turnCancel.no') }
    );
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
        props: { align: 'right', sx: { width: '15%', maxWidth: '15%', ...sxDefault } },
      },
      {
        children: t('avnav.list.table.post'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.responsible'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.createAt'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.actionPlan'),
        props: { align: 'left', sx: { width: '15%', maxWidth: '15%', ...sxDefault } },
      },
      {
        children: t('avnav.list.table.status'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.list.table.actions.name'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
    ];

    return list;
  }, [i18nLanguage]);

  const tableData = useMemo(() => {
    if (!result) return [];

    return result.data.map((avnav) => [
      { children: avnav.cronId, props: { align: 'left' } as TableCellProps },
      { children: avnav.id, props: { align: 'left' } as TableCellProps },
      {
        children: avnav.configWorkInstruction.worInsDocNumber,
        props: { align: 'right' } as TableCellProps,
      },
      { children: avnav.workInstruction.workName, props: { align: 'left' } as TableCellProps },
      { children: avnav.createdBy, props: { align: 'left' } as TableCellProps },
      { children: formatDate(avnav.createdAt), props: { align: 'right' } as TableCellProps },
      {
        children: `${avnav.actionsCompletedCount}/${avnav.actionsTotalCount} concluído(s)`,
        props: { align: 'left' } as TableCellProps,
      },
      {
        children: (
          <Tag $status={avnav.status as unknown as AvNavStatusEnum} $mode="avnav">
            {STATUS_AVNAV[avnav.status as unknown as AvNavStatusEnum]}
          </Tag>
        ),
        props: { align: 'left' } as TableCellProps,
      },
      {
        children: (() => {
          const status = avnav.status as unknown as AvNavStatusEnum;

          const allActions: Actions[] = [
            {
              name: t('avnav.controls.view'),
              onClick: () => {
                onRedirect(avnav.id, 'view');
              },
              icon: 'view' as MenuIconActions,
            },
            {
              name: t('avnav.controls.monitorActions'),
              onClick: () => {
                onRedirect(avnav.id, 'accompany');
              },
              icon: 'edit' as MenuIconActions,
            },
            {
              name: 'Editar plano de ação',
              onClick: () => {
                onRedirect(avnav.id, 'edit');
              },
              icon: 'view' as MenuIconActions,
            },
            {
              name: t('avnav.controls.continueDraft'),
              onClick: () => {
                onRedirect(avnav?.cronId, 'draft', avnav?.workId);
              },
              icon: 'view' as MenuIconActions,
            },
            {
              name: t('avnav.controls.cancel'),
              onClick: () => handleCancel(avnav.id),
              icon: 'inactivate' as MenuIconActions,
            },
          ];

          let actionsToShow = allActions;

          if (status === AvNavStatusEnum.Completed) {
            actionsToShow = allActions.filter((a) =>
              [ t('avnav.controls.view'), t('avnav.controls.monitorActions')].includes(a.name)
            );
          } else if (status === AvNavStatusEnum.Draft) {
            actionsToShow = allActions.filter((a) =>
              [t('avnav.controls.continueDraft'), t('avnav.controls.cancel')].includes(a.name)
            );
          }
           else if (status === AvNavStatusEnum.Obsolete) {
            actionsToShow = allActions.filter((a) =>
              [t('avnav.controls.view')].includes(a.name)
            );
          } 
          else if (status === AvNavStatusEnum.Canceled) {
            actionsToShow = allActions.filter((a) => [t('avnav.controls.view')].includes(a.name));
          }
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

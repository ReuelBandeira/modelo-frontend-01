import { Table, TableProps } from '@/components/UI/Table';
import { Table as TableBase } from '@/components/Table';
import { SxProps, TableCellProps, TablePaginationOwnProps, Tooltip } from '@mui/material';
import { Stack, Theme } from '@mui/system';
import { useMemo } from 'react';
import dayjs from 'dayjs';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusRegistersEnum } from '@/enums/status';
import { useTranslation } from 'react-i18next';
import { Eye, PenLine, Trash2 } from 'lucide-react';
import { IconButton } from '@/components/Menu/MenuContainer';
import { alert } from '@/store/alert';
import { EmptyStateContainer } from '@/components/EmptyState/EmptyStateContainer';
import { NoItemsIcon } from '@/assets/icons/noItems';
import { EmptyStateDescription } from '@/components/EmptyState/EmptyStateDescription';
import { BoldDescription } from '@/features/WorkInstructions/Form/components/InstructionsList/EmptyList/style';


export type Responsible = { keyUseId: number; keyUseName: string };

interface ActionPlanTableProps {
  dataStudyItemActions: any;
  isLoading: boolean;
  isAccompany?: boolean;
  isView?: boolean;
  pagination?: {
    count: TablePaginationOwnProps['count'];
    rowsPerPage: TablePaginationOwnProps['rowsPerPage'];
    page: TablePaginationOwnProps['page'];
    onPageChange: TablePaginationOwnProps['onPageChange'];
    rowsPerPageOptions?: TablePaginationOwnProps['rowsPerPageOptions'];
    onRowsPerPageChange?: TablePaginationOwnProps['onRowsPerPageChange'];
  };
  idCurrentUser?:number | null;
  responsiblesPlanAction?:Responsible[]
  avnavIdOwner?: number | null;
  onDelete?: (action: any) => void;
  onEdit?: (action: any) => void;
  onView?: (action: any) => void;
}

export default function ActionPlanTable({
  dataStudyItemActions,
  isLoading,
  isAccompany,
  isView,
  onEdit,
  onView,
  onDelete,
  pagination,
  idCurrentUser,
  responsiblesPlanAction,
  avnavIdOwner
}: ActionPlanTableProps) {
  const { t } = useTranslation();

  const STATUS_AVNAV_REGISTERS: Record<AvNavStatusRegistersEnum, string> = {
    [AvNavStatusRegistersEnum.Pending]: t('avnav.status.pending'),
    [AvNavStatusRegistersEnum.InDelay]: t('avnav.status.inDelay'),
    [AvNavStatusRegistersEnum.Done]: t('avnav.status.done'),
    [AvNavStatusRegistersEnum.Obsolete]: t('avnav.status.obsolete'),
    [AvNavStatusRegistersEnum.Canceled]: t('avnav.status.cancelled'),
  } as const;

  const headers: TableProps['headers'] = useMemo(() => {
    const sxDefault: SxProps<Theme> = { paddingBlock: '0.625rem !important' };

    return [
      {
        children: t('avnav.view.actionPlan.table.type'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.view.actionPlan.table.description'),
        props: { align: 'left', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.view.actionPlan.table.owner'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.view.actionPlan.table.deadLine'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: 'Status',
        props: { align: 'center', sx: { ...sxDefault } },
      },
      {
        children: t('avnav.view.actionPlan.table.actions.name'),
        props: { align: 'center', sx: { ...sxDefault } },
      },
    ];
  }, [t]);

  const handleDelete = async (id: any) => {
    if (!id) return;
    alert.confirm(
      t('avnav.actions.view.deleteTitle', {
        defaultValue: `${t('avnav.alerts.deleteVideo.title')}`,
      }),
      t('avnav.actions.view.deleteSubtitle', {
        defaultValue: `${t('avnav.alerts.deleteVideo.subTitle')}`,
      }),
      async () => {
        await onDelete?.(id);
      },
      () => {},
      { cancelText: t('common.no', { defaultValue: `${t('avnav.analysis.modal.alert.no')}` }) }
    );
  };



  const tableData = useMemo(() => {
    return dataStudyItemActions?.map((item: any) => {

       const itemResponsibleId = Number(item.actionStudy?.responsible?.keyUseId);
    
          const isRespPlanAction = itemResponsibleId === Number(idCurrentUser) 
          const isAvnavOwner =  Number(idCurrentUser) === Number(avnavIdOwner);
    
      return [
        { children: item.typeOperation, props: { align: 'left' as TableCellProps['align'] } },
        { children: item.description, props: { align: 'left' as TableCellProps['align'] } },
        {
          children: item?.actionStudy?.responsible?.keyUseName,
          props: { align: 'center' as TableCellProps['align'] },
        },
        {
          children: `${dayjs(item?.actionStudy?.deadLine).format('DD/MM/YYYY')}`,
          props: { align: 'center' as TableCellProps['align'] },
        },
        {
          children: (
            <Tag
              $status={item.actionStudy.status as unknown as AvNavStatusRegistersEnum}
              $mode="avnav-registers"
            >
              {
                STATUS_AVNAV_REGISTERS[
                  item.actionStudy.status as unknown as AvNavStatusRegistersEnum
                ]
              }
            </Tag>
          ),
          props: { align: 'left' } as TableCellProps,
        },
        {
          children: (
            <Stack direction="row" spacing={1} justifyContent="center">
              {isView &&  (
                <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => onView?.(item)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>
              )}
              {isAccompany && !isRespPlanAction && !isAvnavOwner && (
                <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => onView?.(item)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>
              )}
              {isAccompany && (isRespPlanAction || isAvnavOwner) && (
                <>
                  <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => onView?.(item)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>
                {
                  (isAvnavOwner || item.actionStudy.status !== 3) && (
                       <Tooltip title={t('avnav.accompany.tooltip.edit')}>
                    <IconButton
                      onClick={() => onEdit?.(item)}
                      sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                    >
                      <PenLine />
                    </IconButton>
                  </Tooltip> 
                  )
                }
                </>
              )}
               {isAccompany && isAvnavOwner && (
                <>
                
                  <Tooltip title={t('avnav.accompany.tooltip.remove')}>
                    <IconButton
                      onClick={() => handleDelete(item?.actionStudy?.id)}
                      sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                    >
                      <Trash2 />
                    </IconButton>
                  </Tooltip>
                </>
              )}
            </Stack>
          ),
          props: { align: 'center' },
        },
      ];
    });
  }, [t, dataStudyItemActions, idCurrentUser, responsiblesPlanAction, onEdit, onView]);

  return <Table headers={headers} data={tableData} isLoading={isLoading} pagination={pagination} empty={
    !isLoading && tableData.length === 0 ? (
      <TableBase.Row>
        <TableBase.Cell colSpan={12} align="center" sx={{ padding: '2rem', color: '#888' }}>
          <EmptyStateContainer>
            <NoItemsIcon />
            <EmptyStateDescription>
                <BoldDescription>
                <div
                  style={{
                    display:'flex',
                    marginTop:'2rem'
                  }}
                >{t('avnav.view.actionPlan.table.list')}
                </div>
                </BoldDescription>
                 <div
                  style={{
                    display:'flex',
                    justifyContent:'center',
                    alignItems: 'center',
                    marginTop: '.5rem',
                  }}
                 >
                    {t('avnav.view.actionPlan.table.empty')}
            </div>
            </EmptyStateDescription>
          </EmptyStateContainer>
        </TableBase.Cell>
      </TableBase.Row>
    ) : null
  }
  />;
}

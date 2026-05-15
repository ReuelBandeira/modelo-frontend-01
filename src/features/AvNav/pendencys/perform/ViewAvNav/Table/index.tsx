import { Table, TableProps } from '@/components/UI/Table';
import { SxProps, TableCellProps, Tooltip } from '@mui/material';
import { Stack, Theme } from '@mui/system';
import { useMemo } from 'react';
import dayjs from 'dayjs';
import { Tag } from '@/components/UI/Tag';
import { AvNavStatusRegistersEnum } from '@/enums/status';
import { useTranslation } from 'react-i18next';
import { Eye, PenLine } from 'lucide-react';
import { IconButton } from '@/components/Menu/MenuContainer';

interface ActionPlanTableProps {
  dataStudyItemActions: any;
  isLoading: boolean;
  idResponsible?:number | null
  isAccompany?: boolean;
  isView?: boolean;
  onEdit?: (action: any, isDone: boolean) => void;
  onView?: (action: any) => void;
}

export default function ActionPlanTable({
  dataStudyItemActions,
  isLoading,
  isAccompany,
  idResponsible,
  isView,
  onEdit,
  onView,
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

  const tableData = useMemo(() => {
    return dataStudyItemActions?.map((item: any) => {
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
              {isView && (
                <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => console.log('Visualizar', item.id)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>
              )}
              {isAccompany &&  item.actionStudy.responsible.keyUseId !== idResponsible && (
                <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => onView?.(item)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>
              )
              
           
              }
              {isAccompany && item.actionStudy.responsible.keyUseId === idResponsible && (
                <>
                   <Tooltip title={t('avnav.view.actionPlan.table.actions.tooltips.view')}>
                  <IconButton
                    onClick={() => onView?.(item)}
                    sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                  >
                    <Eye />
                  </IconButton>
                </Tooltip>

                  <Tooltip title={t('avnav.accompany.tooltip.edit')}>
                    <IconButton
                      onClick={() => onEdit?.(item, item.actionStudy.status === AvNavStatusRegistersEnum.Done ? true : false)}
                      sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                    >
                      <PenLine />
                    </IconButton>
                  </Tooltip>
                </>
               )}   

                  {/* <Tooltip title={t('avnav.accompany.tooltip.remove')}>
                    <IconButton
                      onClick={() => console.log('Excluir', item.id)}
                      sx={{ background: '#0000 !important', boxShadow: 'none !important' }}
                    >
                      <Trash2 />
                    </IconButton>
                  </Tooltip> */}
                
    
            </Stack>
          ),
          props: { align: 'center' },
        },
      ];
    });
  }, [t, dataStudyItemActions, isAccompany, idResponsible, onEdit, onView]);

  return <Table headers={headers} data={tableData} isLoading={isLoading} pagination={undefined} />;
}

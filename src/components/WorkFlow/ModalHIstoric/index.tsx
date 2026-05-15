import { Modal } from '@/components/UI';
import { Table, TableProps } from '@/components/UI/Table';
import { IWorkflowStep } from '@/interfaces/workflow/IWorkflowStep';
import { Box, Typography, useTheme, Tabs, Tab } from '@mui/material';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusDot } from '../styles';

type Props = {
  isOpen: boolean;
  steps: IWorkflowStep[];
  handleClose: () => void;
  dataAVNAVHistoric?: any;
};

type TabType = 'CRONO' | 'AVNAV';

export const ModalHistoric = ({ isOpen, steps, handleClose, dataAVNAVHistoric }: Props) => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState<TabType>('CRONO');

  const statusColorMap: Record<number, string> = {
    1: '#5D5D5D',
    2: '#5000BE',
    3: '#0BC549',
    9: '#E51E2A',
    10: '#0050DC',
    11: '#FDB014',
    12: '#FDB014',
    13: '#B0B0B0',
    14: theme.palette.tags.obsolete,
  };

  const actionNameMap: Record<number, string> = {
    1: t('workflow.actions.request'),
    2: t('workflow.actions.dataCollect'),
    3: t('workflow.actions.validate'),
    4: t('workflow.actions.validate'),
    10: t('workflow.actions.dataCollect'),
    11: t('workflow.actions.dataCollect'),
    12: t('workflow.actions.validate'),
    21: t('workflow.actions.validate'),
  };

  const stageNameMap: Record<number, string> = {
    1: t('workflow.status.dataCollect'),
    2: t('workflow.status.inCollect'),
    3: t('workflow.status.approved'),
    9: t('workflow.status.failed'),
    10: t('workflow.status.awaitingValidate'),
    11: t('workflow.status.overdueCollect'),
    12: t('workflow.status.overdueValidate'),
    13: t('workflow.status.cancel'),
    14: t('workflow.status.obsolete'),
  };

  const formatDate = (iso: string) => {
    try {
      const dt = new Date(iso);
      return i18n.language === 'pt-BR'
        ? dt.toLocaleDateString('pt-BR')
        : dt.toLocaleDateString('en-US');
    } catch {
      return iso;
    }
  };

  const cronoHeaders = useMemo<TableProps['headers']>(
    () => [
      { children: t('workflow.table.headers.stage'), props: { align: 'left' } },
      { children: 'Status', props: { align: 'left' } },
      {
        children: t('workflow.table.headers.responsibleUser'),
        props: { align: 'left' },
      },
      { children: t('workflow.table.headers.date'), props: { align: 'right' } },
    ],
    [t]
  );

  const avNavHeaders = useMemo<TableProps['headers']>(
    () => [
      { children: t('workflow.table.headers.post'), props: { align: 'left' } },
      { children: t('workflow.table.headers.revCron'), props: { align: 'center' } },
      { children: t('workflow.table.headers.responsibleUser'), props: { align: 'left' } },
      { children: t('workflow.table.headers.date'), props: { align: 'right' } },
    ],
    [t]
  );

  const cronoTableData = useMemo<TableProps['data']>(() => {
    return steps.map((step) => {
      const stageId = step.stageStatus.stage.stageId;
      const dotColor = statusColorMap[stageId] || '#757575';

      return [
        {
          children: actionNameMap[step.action.actionId] || '-',
          props: { align: 'left' },
        },
        {
          children: (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <StatusDot dotColor={dotColor} />
              <Typography fontWeight={700} fontSize={14}>
                {stageNameMap[stageId]}
              </Typography>
            </Box>
          ),
        },
        {
          children: step.actionsWorkflowUserId,
          props: { align: 'left' },
        },
        {
          children: formatDate(step.actionsWorkflowCreatedAt),
          props: { align: 'right' },
        },
      ];
    });
  }, [steps, t]);

  const avNavTableData = useMemo<TableProps['data']>(() => {
    if (!dataAVNAVHistoric || !Array.isArray(dataAVNAVHistoric)) {
      return [];
    }
    
    return dataAVNAVHistoric?.map((item: any) => [
      {
        children: item?.workName,
        props: { align: 'left' },
      },
      {
        children: item?.cronReview,
        props: { align: 'center' },
      },
      {
        children: item?.userResponsible,
        props: { align: 'left' },
      },
      {
        children: formatDate(item?.createdAt),
        props: { align: 'right' },
      },
    ]);
  }, [dataAVNAVHistoric]);

  return (
    <Modal
      maxWidth="55.75rem"
      isOpen={isOpen}
      mode="onlyPreview"
      onClose={handleClose}
      title={t('workflow.table.title')}
      hasFooter={{ cancel: t('common.buttons.cancel') }}
    >
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: '1.5rem' }}>
        <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
          <Tab value="CRONO" label={t('workflow.table.tabCrono')} sx={{ textTransform: 'none' }} />
          {
            dataAVNAVHistoric?.length > 0 && (
              <Tab value="AVNAV" label={t('workflow.table.tabAvNav')} />
            )
          }
        </Tabs>
      </Box>
      <Table
        headers={activeTab === 'CRONO' ? cronoHeaders : avNavHeaders}
        data={activeTab === 'CRONO' ? cronoTableData : avNavTableData}
      />
    </Modal>
  );
};

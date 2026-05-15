import { Card } from '@/components/UI/Card';
import { IStudyItemSummaryResponse, IUsersSummaryList } from '@/interfaces/AvNav/IAnalysis';
import { Box, Grid2, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { TimeSummaryCards } from './components/timeSummaryCards';
import { useQuery } from '@tanstack/react-query';
import { GetStudyItemSummary } from '@/services/AvNav/get-avnav-analysis';
import { PieDistributionChart } from '@/components/Charts/ComposedAvNavPieChart';
import { PieWorkZoneChart } from '@/components/Charts/ComposedAvNavZonePieChart';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { ChronoOperation, ChronoOperationsList } from './components/operationsTable';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import type {
  GetResponsibleContent,
  ResponsibleResponse,
} from '@/features/Responsibles/types/responsibles';
import { useEffect, useState } from 'react';
import { ActionViewData, ViewActionModal } from './components/viewActionModal';
import { GetActionStudyChronoanaly } from '@/services/AvNav/get-avnav-analysis-actions';
import { deleteActionStudyChronoanaly } from '@/services/AvNav/del-avnav-action-analysis';
import { toast } from 'react-toastify';
import { updateActionStudyChronoanaly } from '@/services/AvNav/put-avnav-actions-analysis';
import { useSearchParams } from 'react-router-dom';
import { SuggestionTag } from '../selectPost/components/suggestionTag';

type Props = {
  studyId?: number | null;
};

export const AnalysisStep = ({ studyId }: Props) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [viewOpen, setViewOpen] = useState(false);
  const [viewOp, setViewOp] = useState<ChronoOperation | null>(null);
  const [viewAction, setViewAction] = useState<ActionViewData | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [wasteCount,setWasteCount] =useState<number>(0)
  const [editPayload, setEditPayload] = useState<any>(null);
  const [cronParams] = useSearchParams()
  const maskParam = cronParams.get('mask')?? ''


  const {
    data: summary,
    isLoading: isLoadingSummary,
    isError: isErrorSummary,
    error: errorSummary,
  } = useQuery<IStudyItemSummaryResponse>({
    queryKey: ['StudyItemSummary', studyId],
    queryFn: async () => {
      const res = await GetStudyItemSummary({ studyId: Number(studyId) });
      if (!res) throw new Error('Resumo não encontrado');
      setWasteCount(res.wasteCount)
      return res;
    },
    enabled: !!studyId,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    staleTime: 0,
  });

  const {
    data: chronoItems,
    isLoading: isLoadingChrono,
    isError: isErrorChrono,
    error: errorChrono,
    refetch: refetchChrono,
  } = useQuery<any[]>({
    queryKey: ['ChronoanalysisStudyItem', studyId],
    queryFn: async () => {
      const res = await GetChronoanalysisStudyItem({ studyId: Number(studyId) });
      if (!res) throw new Error('Itens não encontrados');
      return res;
    },
    enabled: !!studyId,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    staleTime: 0,
  });

  const {
    data: deleteResult,
    isFetching: isDeleting,
    isSuccess: deleteSuccess,
  } = useQuery({
    queryKey: ['DeleteActionStudyChronoanaly', deleteId],
    enabled: deleteId != null,
    staleTime: 0,
    gcTime: 0, 
    refetchOnWindowFocus: false,
    retry: 0,
    queryFn: async () => {
      if (deleteId == null) return null;
      return await deleteActionStudyChronoanaly({ id: deleteId });
    },
  });

  const {
  isFetching: isSaving,
  isSuccess: saveSuccess,
} = useQuery({
  queryKey: ['UpdateActionStudyChronoanaly', editPayload?.id ?? null, editPayload?.description, editPayload?.responsibleId, editPayload?.deadLine],
  enabled: !!editPayload?.id,     
  gcTime: 0,
  staleTime: 0,
  refetchOnWindowFocus: false,
  retry: 0,
  queryFn: async () => {
    if (!editPayload?.id) return null;
    return await updateActionStudyChronoanaly(editPayload);
  },
});

  useEffect(() => {
    if (!deleteSuccess) return;
    toast.success('Excluído com sucesso.');
    setViewOpen(false);
    setDeleteId(null);
    refetchChrono(); 
  }, [deleteSuccess]);
  console.log('deleteResult', deleteResult);

  useEffect(() => {
  if (!saveSuccess || !editPayload?.id) return;
  toast.success('Alterações salvas com sucesso.');
  setEditPayload(null);
  setViewOpen(false);
  refetchChrono(); 
}, [saveSuccess, editPayload, refetchChrono]);

  const { data: responsiblesRes } = useQuery<GetResponsibleContent>({
    queryKey: ['Responsible-One', studyId],
    enabled: !!studyId,
    queryFn: () => GetResponsibles({ limit: 10, page: 1, name: '' }),
  });

  const responsiblesSummary: IUsersSummaryList = (responsiblesRes?.data ?? []).map(
    (r: ResponsibleResponse) => ({
      keyUseId: (r as any).keyUseId ?? (r as any).id,
      keyUseName: (r as any).keyUseName ?? (r as any).name,
    })
  );

  if (!studyId) return <div>ID ausente</div>;
  if (isLoadingSummary && !summary) return <div>Carregando análise…</div>;
  if (isErrorSummary) {
    const msg = (errorSummary as Error | undefined)?.message ?? 'Erro ao carregar a análise.';
    return <div>{msg}</div>;
  }

  const dataSummary = summary as IStudyItemSummaryResponse;

  const handleView = async (op: ChronoOperation) => {
    const action = await GetActionStudyChronoanaly({ studyItemId: Number(op.id) });
    setViewOp(op);
    setViewAction(action);
    setViewOpen(true);

  };

  const descriptionTagWaste = () => {
    const waste = wasteCount
    return (
      t('avnav.analysis.tagwaste') + ` ${waste}`
    )
  }
  
  return (
    <Box sx={{ marginTop: '1rem' }}>
      <Card title={t('avnav.analysis.timeanalysis.title')} accordion={false}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <TimeSummaryCards data={dataSummary} />
        </Box>
      </Card>
      <Card title={t('avnav.analysis.cardgraphs.graphs')} accordion={true}>
        <Typography sx={{ fontSize: '1rem', color: theme.palette.card.font, marginBottom: '1rem' }}>
          {t('avnav.analysis.cardgraphs.checkdata')}
        </Typography>
        <Box sx={{ display: 'flex',flexDirection: 'column', gap: '2rem' }}>
          <Grid2 container spacing={2} sx={{ marginTop: 0 }}>
            <Grid2 size={5} sx={{ display: 'flex' }}>
              <Card
                accordion={false}
                type="gray"
                title={t('avnav.analysis.cardgraphs.distribution')}
                description={t('avnav.analysis.cardgraphs.activitiesdistribution')}
                wrapperStyles={{ display: 'flex', flexDirection: 'column', flex: 1, height: 534, width: 542}}
              >
                <PieDistributionChart
                  data={dataSummary}
                  outerRadius={110}
                  innerRadiusOffset={52}
                  tooltipTitle="Distribuição"
                />
              </Card>
            </Grid2>
            <Grid2 size={7} sx={{ display: 'flex' }}>
              <Card
                accordion={false}
                type="gray"
                title={t('avnav.analysis.cardgraphs.workareas')}
                description={
                 t('avnav.analysis.cardgraphs.activitiesdistribution')
                }
                wrapperStyles={{ display: 'flex', flexDirection: 'column', flex: 1, height: 534, width: 1162 }}
              >
                <PieWorkZoneChart 
                  mask={Number(maskParam)} 
                  data={dataSummary} 
                  outerRadius={110} 
                />
              </Card>
            </Grid2>
          </Grid2>
        </Box>
      </Card>
      <Card title={t('avnav.analysis.cardgraphs.recordedtransactions')} accordion={true}>
        <Typography sx={{ fontSize: '1rem', color: theme.palette.card.font }}>
          {t('avnav.analysis.cardgraphs.operationlist')}
        </Typography>
        {
          wasteCount > 0 ?   
          <div style={{marginTop: '8px'}}>
           <SuggestionTag showTitle={false} showSubtitle={false} workstationDesription={descriptionTagWaste()} />
        </div> : ''
        }

        {isLoadingChrono && <div>{t('avnav.analysis.cardgraphs.loading')}</div>}
        {isErrorChrono && (
          <div>{(errorChrono as Error | undefined)?.message ?? 'Erro ao carregar operações.'}</div>
        )}

        {!!chronoItems && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <ChronoOperationsList
              items={chronoItems as ChronoOperation[]}
              onView={handleView}
              onCreateAction={({ operation, data }: any) => {
                console.log('Criar ação para', operation, data);
              }}
              responsibles={responsiblesSummary}
              onReloadOperations={() => refetchChrono()}
            />
          </Box>
        )}
      </Card>
      <ViewActionModal
        open={viewOpen}
        onClose={() => setViewOpen(false)}
        operation={viewOp}
        action={viewAction}
        responsibles={responsiblesSummary}                
        loadingDelete={isDeleting}
        loadingSave={isSaving}                           
        onDelete={async (a) => setDeleteId(a.id)}
        onSave={async (payload) => setEditPayload(payload)} 
      />
    </Box>
  );
};

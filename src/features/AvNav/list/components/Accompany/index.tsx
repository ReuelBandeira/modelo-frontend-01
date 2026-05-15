import { Container } from '@/features/AvNav/styles';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { GetAvanav } from '@/services/AvNav/get-avnav';
import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CollectionsHeader } from './Header';
import { AvNavTableHeader } from '@/features/AvNav/components/TableHeader';
import { Box, Tooltip, Typography as TypographyAvNav, useTheme } from '@mui/material';
import { BoxGroup } from '@/components/FloatingArea';
import { Button } from '@/components/UI';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Card } from '@/components/UI/Card';
import ActionPlanTable from '../ViewAvNav/Table';
import { useTranslation } from 'react-i18next';
import { GetChronoanalysisStudyItem } from '@/services/AvNav/get-list-item-classification';
import { PlusIcon } from 'lucide-react';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
import { CreateActionModal } from './createActionModal';
import { useCallback, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { IUsersSummaryList } from '@/interfaces/AvNav/IAnalysis';
import {
  GetResponsibleContent,
  ResponsibleResponse,
} from '@/features/Responsibles/types/responsibles';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { toast } from 'react-toastify';
import { saveActionStudyChronoanaly } from '@/services/AvNav/post-avnav-actions';
import { updateActionStudyChronoanaly } from '@/services/AvNav/patch-avnav-actions';
import { deleteActionStudyChronoanaly } from '@/services/AvNav/del-avnav-action-analysis';
import { GetActionStudyAttached } from '@/services/AvNav/get-avnav-action-attached';
import { GetResponsibleMe } from '@/features/Responsibles/services/get-responsible-me';
import { useAuthStore } from '@/store/auth';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export interface IActionsSummaryResponse {
  id: number;
  typeOperation: string;
}

interface IEditingAction {
  actionStudy: {
    studyItemId: number;
  };
  studyId: number;
  id: number;
}

export type IActionsSummaryList = IActionsSummaryResponse[];

export const AvNavAnalysisAccompany = () => {
  const { t } = useTranslation();
  const {user} = useAuthStore();
  const theme = useTheme();
  const { scrollRef } = useOutletContext<ContextType>();
  const navigate = useSafeNavigate();
  const [searchParams] = useSearchParams();
  const filterAvNavId = searchParams.get('avnavId');

  const [selectedOperation, setSelectedOperation] = useState<any>(null);
  const queryClient = useQueryClient();
  const [openModal, setOpenModal] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit' | 'view'>('create');
  const [editingAction, setEditingAction] = useState<IEditingAction | null>(null);

  const addAction = () => {
    setSelectedOperation(null);
    setOpenModal(true);
    setMode('create');
    setEditingAction(null);
  };

  const handleEdit = (action: any) => {
    setEditingAction(action);
    setMode('edit');
    setOpenModal(true);
  };

  const handleView = (action: any) => {
    setEditingAction(action);
    setMode('view');
    setOpenModal(true);
  };

  const avnavId = filterAvNavId ? Number(filterAvNavId) : null;
  const isValidId = avnavId !== null && !isNaN(avnavId);

  const handleCreateAction = useCallback(async (payload: any) => {
    try {
      const { data, selectedOperationData } = payload;
      if (!avnavId) return;
      const studyItemId = selectedOperationData.id;
      const description = data.description;
      const responsibleId = data.responsibleId;
      const deadLine = data.dueDate;

      await saveActionStudyChronoanaly({
        studyItemId,
        description,
        responsibleId,
        deadLine,
      });
      toast.success(t('avnav.toast.recordAdd'));
      queryClient.invalidateQueries({ queryKey: ['avnav-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['avnav-no-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['Avnav-View', avnavId] });
    } catch (error) {
      console.error('ERRO AO SALVAR:', error);
    }
  }, []);

  const handleUpdateAction = useCallback(async (payload: any) => {
    try {
      await updateActionStudyChronoanaly({
        id: payload.id,
        responsibleId: Number(payload.data.responsibleId),
        deadLine: payload.data.dueDate,
        description: payload.data.description,
      });

      toast.success(t('avnav.toast.recordEdit'));
      queryClient.invalidateQueries({ queryKey: ['avnav-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['avnav-no-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['Avnav-View', avnavId] });
    } catch (error) {
      console.error('ERRO AO SALVAR:', error);
    }
  }, []);

  const { data: result, isLoading } = useQuery<IAvnavListResponse | null>({
    queryKey: ['Avnav-View', avnavId],
    queryFn: () => GetAvanav({ id: avnavId! }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const data = result as any;

  const { data: studyItemActions, isLoading: isStudyLoading } = useQuery({
    queryKey: ['avnav-actions', avnavId],
    queryFn: () =>
      GetChronoanalysisStudyItem({ studyId: Number(avnavId), actions: true, pagination: true }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  const dataStudyItemActions = studyItemActions as any;
  const methods = useForm();

  const { data: studyItemNoActions } = useQuery({
    queryKey: ['avnav-no-actions', avnavId],
    queryFn: () =>
      GetChronoanalysisStudyItem({ studyId: Number(avnavId), actions: false, pagination: false }),
    enabled: isValidId,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

    const {data: userData} = useQuery({
        queryKey: ['user-data', user!.preferred_username],
        queryFn: () => GetResponsibleMe({
          keyUsePreferredUsername: user!.preferred_username,
        }),
        refetchOnMount: true,
        refetchOnWindowFocus: false,
  
    })
  

  const dataStudyItemNoActions = studyItemNoActions as any;

  const { data: responsiblesRes } = useQuery<GetResponsibleContent>({
    queryKey: ['Responsible-One', avnavId],
    enabled: isValidId,
    queryFn: () => GetResponsibles({ limit: 10, page: 1, name: '' }),
  });


  const responsiblesSummary: IUsersSummaryList = (responsiblesRes?.data ?? []).map(
    (r: ResponsibleResponse) => ({
      keyUseId: (r as any).keyUseId ?? (r as any).id,
      keyUseName: (r as any).keyUseName ?? (r as any).name,
    })
  );

  const operationsSummary: IActionsSummaryList = (dataStudyItemNoActions ?? []).map((r: any) => ({
    id: (r as any).id ?? (r as any).id,
    typeOperation: (r as any).typeOperation ?? (r as any).name,
  }));

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await deleteActionStudyChronoanaly({ id });
    },
    onSuccess: () => {
      toast.success('Excluído com sucesso.');
      setOpenModal(false);
      queryClient.invalidateQueries({ queryKey: ['avnav-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['avnav-no-actions', avnavId] });
      queryClient.invalidateQueries({ queryKey: ['Avnav-View', avnavId] });
    },
  });

  const { data: dataAttached } = useQuery({
    queryKey: ['GetActionStudyAttached', editingAction?.id],
    queryFn: () => GetActionStudyAttached(Number(editingAction?.id)),
    enabled: !!editingAction?.id,
  });

  // const handleSave = () => {
  //   navigate(-1);
  //   toast.success('Salvo com sucesso.');
  // };

  console.log('é o dono do id no pai', result)

  return (
    <Container>
      <CollectionsHeader result={result} />
      <Box sx={{ marginTop: '2rem' }}>
        <AvNavTableHeader result={data} source="accompany" isLoading={isLoading} />
      </Box>
      <Box sx={{ marginTop: '2rem', marginBottom: '1rem' }}>
        <Card title={t('avnav.view.actionPlan.title')} accordion={true}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <TypographyAvNav sx={{ fontSize: '1rem', color: theme.palette.card.font }}>
              {t('avnav.view.actionPlan.subtitle')}
            </TypographyAvNav>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'end' }}>
            <Tooltip title={t('avnav.accompany.tooltip.add')}>
              <Button
                variant="contained"
                buttonType="square"
                type="button"
                sx={{ marginTop: '.75rem' }}
                onClick={addAction}
              >
                <PlusIcon size="medium" />
              </Button>
            </Tooltip>
          </Box>
          <ActionPlanTable
            dataStudyItemActions={dataStudyItemActions}
            isLoading={isStudyLoading}
            isAccompany={true}
            onEdit={handleEdit}
            onView={handleView}
            onDelete={(id: number) => deleteMutation.mutate(id)}
            idCurrentUser={userData ? userData.keyUseId : null}
            responsiblesPlanAction = {responsiblesSummary}
            avnavIdOwner = {result ? result.createdById : null}
          />
        </Card>
      </Box>
      <BoxGroup sx={{ padding: '16px 64px', marginTop: '2rem' }}>
        <Button variant="outlined" buttonType="simple" onClick={() => navigate(-1)}>
          {t('avnav.controls.back')}
        </Button>
      </BoxGroup>
      <AutoScrollButton scrollRef={scrollRef} />
      {/* Modal de Criação de Ação */}
      <FormProvider {...methods}>
        <CreateActionModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          operation={selectedOperation}
          onSubmit={handleCreateAction}
          onSubmitEdit={handleUpdateAction}
          onDelete={(id: number) => deleteMutation.mutate(id)}
          editData={editingAction}
          mode={mode}
          responsibles={responsiblesSummary}
          operations={operationsSummary}
          dataActions={dataStudyItemNoActions}
          dataAttached={dataAttached}
          source="accompany"
        />
      </FormProvider>
    </Container>
  );
};

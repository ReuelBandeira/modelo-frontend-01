import { ViewCollectDelayHeader } from './ViewHeader';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { Container } from './styles';
import { useQuery } from '@tanstack/react-query';
import { ViewRequestTable } from './ViewRequestTable';
import { ViewCollectTable } from './ViewCollectTable';
import { ViewWorkstations } from './ViewWorkstations';
import { ViewCollectDelayControll } from './Controll';
import { useEffect, useState } from 'react';
import { getActionsHistoric } from '@/services/Workflow/HistoricService';
import { getActionsWorkFlow } from '@/services/Workflow/WorkflowService';
import { WorkflowStatusAccordion } from '@/components/WorkFlow/WorkflowStatusAccordion';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function ViewCollectDelay() {
  const { state } = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const [history, setHistory] = useState<any[]>([]);
  const [workflow, setWorkflow] = useState<any[]>([]);
  const { scrollRef } = useOutletContext<ContextType>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1]
  const cronIdParam = state?.cronId ?? (splitUrl ? Number(splitUrl) : null);
  
  const { data: cron, isLoading } = useQuery({
    queryKey: ['Cronoanalysis-One', cronIdParam],
    queryFn: () => GetCronoanalysi({ id: cronIdParam }),
  });

  const getHistoricStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!cron?.cronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsHistoric(moduleId, workflowid, cron?.cronId);
      setHistory(response || []);
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setHistory([]);
    }
  };

  const getWorkflowStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!cron?.cronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsWorkFlow(moduleId, workflowid, cron?.cronId);
      setWorkflow((response || []).reverse());
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setWorkflow([]);
    }
  };

  useEffect(() => {
    getHistoricStatus();
    getWorkflowStatus();
  }, [cron?.cronId]);

  return (
    cron && (
      <Container style={{ position: 'relative' }}>
        <ViewCollectDelayHeader cronoReq={cron} />
        <ViewRequestTable cronoReq={cron} isLoading={isLoading} />
        <ViewCollectTable cronoColl={cron} isLoading={isLoading} />
        <ViewWorkstations cronoColl={cron} isLoading={isLoading} />
        <WorkflowStatusAccordion
          steps={workflow}
          historic={history}
          customStyle={{ marginBottom: '1rem' }}
        />
        <ViewCollectDelayControll />
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
    )
  );
}

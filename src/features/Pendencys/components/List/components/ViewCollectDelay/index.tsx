import { ViewCollectDelayHeader } from './ViewHeader';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { useLocation } from 'react-router-dom';
import { Container } from './styles';
import { useQuery } from '@tanstack/react-query';
import { ViewRequestTable } from './ViewRequestTable';
import { ViewCollectTable } from './ViewCollectTable';
import { ViewWorkstations } from './ViewWorkstations';

export function ViewCollectDelay() {
  const { state } = useLocation();

  const { data: cron, isLoading } = useQuery({
    queryKey: ['Pendencys-One', state.cronId],
    queryFn: () => GetCronoanalysi({ id: state.cronId }),
  });

  return (
    cron && (
      <Container>
        <ViewCollectDelayHeader cronoReq={cron} />
        <ViewRequestTable cronoReq={cron} isLoading={isLoading} />
        <ViewCollectTable cronoColl={cron} isLoading={isLoading} />
        <ViewWorkstations cronoColl={cron} />
      </Container>
    )
  );
}

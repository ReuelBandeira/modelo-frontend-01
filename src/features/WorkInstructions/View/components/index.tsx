import { getWorkInstruction } from '@/features/WorkInstructions/services/get-work-instruction';
import { ControlButtonsView } from '@/features/WorkInstructions/View/components/ControlButtons';
import { WorkInstructionViewHeader } from '@/features/WorkInstructions/View/components/Header';
import { InstructionDataView } from '@/features/WorkInstructions/View/components/InstructionData';
import { WorkstationsView } from '@/features/WorkInstructions/View/components/Workstations';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { Container } from './styles';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { InstructionHcView } from './InstructionHc';
import { alert } from '@/store/alert';
import { DuplicateAlertIcon } from '@/assets/icons/alert';
import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function WorkInstructionView() {
  const navigate = useSafeNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const idRef = useRef(location?.state?.id);
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { scrollRef } = useOutletContext<ContextType>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1]
  const cronIdParam = idRef.current ?? (splitUrl ? Number(splitUrl) : null);

  const { data, isLoading } = useQuery({
    queryKey: ['Work-Instruction-One', cronIdParam],
    queryFn: () => getWorkInstruction({ id: cronIdParam }),
    enabled: !!cronIdParam,
  });

  const handleOpenAlertDuplicate = () => {
    alert.confirm(
      t('workInstructions.alerts.duplicate.title'),
      t('workInstructions.alerts.duplicate.description'),
      // () => console.log('duplicar para o id ', data?.worInsId),
      () => navigate(`/work-instruction/create/cronid=${cronIdParam}/duplicate=true`, { state: { id: cronIdParam, isDuplicate: true } }),
      () => null,
      { confirmImg: <DuplicateAlertIcon /> }
    );
  };

  return (
    <Container style={{ position: 'relative' }}>
      <WorkInstructionViewHeader data={data} isLoading={isLoading} />
      <InstructionDataView data={data} isLoading={isLoading} id={cronIdParam} />
      <InstructionHcView data={data} isLoading={isLoading} />
      <WorkstationsView data={data} isLoading={isLoading} />
      <ControlButtonsView
        onClose={() => navigate('/work-instruction')}
        onDuplicate={() => handleOpenAlertDuplicate()}
      />
      <AutoScrollButton scrollRef={scrollRef} />
    </Container>
  );
}

// navigate('/cronoanalysis/study-validation', { state: { cronId: cronId, mode: 'view' } });
import { CollectionsHeader } from './Header';
import { Container } from './styles';

import { Caption } from '@/features/Collections/components/List/components/Caption';
import { requestsSchema } from '@/features/validations/Request';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { CronoanalysisFilter } from './Filters';
import { CronoanalysisTable } from './Table';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

export function Cronoanalysis() {
  const navigate = useSafeNavigate();

  const methods = useForm({
    resolver: yupResolver(requestsSchema),
    defaultValues: {
      cronBranchId: 0,
      cronProductId: 0,
      cronWorkInstructionId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
      worInsStatus: false,
      cronDescription: '',
    },
    shouldUnregister: true,
  });

  const [shouldShowButton, setShouldShowButton] = useState(false);
  function handleOpenModal() {
    navigate('/cronoanalysis/create');
  }

  return (
    <FormProvider {...methods}>
      <Container>
        <CollectionsHeader onCreate={handleOpenModal} showButton={shouldShowButton} />
        <CronoanalysisFilter />
        <Caption />
        <CronoanalysisTable onCreate={handleOpenModal} setShouldShowButton={setShouldShowButton} />
      </Container>
    </FormProvider>
  );
}

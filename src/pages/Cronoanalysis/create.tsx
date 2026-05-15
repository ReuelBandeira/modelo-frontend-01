import { ModalCreateRequests } from '@/features/Cronoanalysis/components/List/components/ModalCreateRequest';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { requestsSchema } from '@/features/validations/Request';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { AlertEnum } from '@/features/Requests/enums';

import { Container } from './styles';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { CronoHeader } from '@/features/Cronoanalysis/components/List/components/ModalCreateRequest/Header';

export default function ModalCreateRequestsPage() {
  const navigate = useSafeNavigate();
  const { t } = useTranslation();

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

  function handleClose() {
    navigate('/cronoanalysis/list'); 
  }

  function handleSuccess() {
    toast.success(t(AlertEnum.SuccessCreate));
    handleClose();
  }

  return (
    <FormProvider {...methods}>
      <Container>
        <CronoHeader />
        <ModalCreateRequests
          isOpen={true}
          handleClose={handleClose}
          handleSuccess={handleSuccess}
        />
      </Container>
    </FormProvider>
  );
}

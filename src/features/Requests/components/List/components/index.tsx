import { useState } from 'react';

import { yupResolver } from '@hookform/resolvers/yup';

import { RequestsHeader } from './Header';
import { ModalCreateRequests } from './ModalCreate';
import { Container } from './styles';

import { AlertEnum } from '@/features/Requests/enums';
import { requestsSchema } from '@/features/validations/Request';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { RequestFilter } from './Filters';
import { RequestsTable } from './Table';

export function Requests() {
  const { t } = useTranslation();
  const [openCreateModal, setOpenCreateModal] = useState(false);

  function handleOpenModal() {
    setOpenCreateModal(true);
  }

  function handleCloseModal() {
    setOpenCreateModal(false);
  }

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: yupResolver(requestsSchema),
    defaultValues: {
      cronBranchId: 0,
      cronProductId: 0,
      cronWorkInstructionId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
    },
  });

  function handleSuccessAlert() {
    setOpenCreateModal(false);
    methods.reset({
      cronBranchId: 0,
      cronProductId: 0,
      cronWorkInstructionId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
    });
    toast.success(t(AlertEnum.SuccessCreate));
  }

  return (
    <FormProvider {...methods}>
      <Container>
        <RequestsHeader onCreate={handleOpenModal} />
        <RequestFilter />
        <RequestsTable onCreate={handleOpenModal} />

        <ModalCreateRequests
          handleClose={handleCloseModal}
          handleSuccess={handleSuccessAlert}
          isOpen={openCreateModal}
        />
      </Container>
    </FormProvider>
  );
}

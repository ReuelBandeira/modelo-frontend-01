import { useState } from 'react';

import { RequestResponse } from '@/features/Requests/types/requests';

import { Table } from '@components/Table';

import { TableCell } from '@/components/Table/TableCell';
import { Tag } from '@/components/UI/Tag';
import { AlertEnum } from '@/features/Requests/enums';
import { STATUS_REQUEST } from '@/features/Requests/enums/status';
import { descriptionSchema } from '@/features/validations/Request';
import { yupResolver } from '@hookform/resolvers/yup';
import dayjs from 'dayjs';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { ModalCancelRequest } from '../../ModalCancel';
import { ModalEditRequest } from '../../ModalEdit';
import { RequestActions } from '../../RequestActions';

type EditModalProps = {
  status: boolean;
  mode: 'edit' | 'preview' | null;
  id: number | null;
};

type CancelModalProps = {
  status: boolean;
  id: number | null;
};

export function RequestsTableRow(data: RequestResponse) {
  const { t } = useTranslation();
  const [openEditModal, setOpenEditModal] = useState<EditModalProps>({
    status: false,
    mode: null,
    id: null,
  });
  const [openCancelModal, setOpenCancelModal] = useState<CancelModalProps>({
    status: false,
    id: null,
  });

  function closeEditModal() {
    setOpenEditModal({ status: false, mode: null, id: null });
  }
  function handleOpenEditModal(mode: 'edit' | 'preview') {
    setOpenEditModal({ status: true, mode, id: data.cronId });
  }
  function closeCancelModal() {
    setOpenCancelModal({ status: false, id: null });
  }
  function handleOpenCancelModal(id: number) {
    setOpenCancelModal({ status: true, id });
  }
  function handleSuccessAlert() {
    setOpenEditModal({ status: false, mode: null, id: null });
    toast.success(t(AlertEnum.SuccessEdit));
  }
  function handleEditMode() {
    setOpenEditModal((state) => ({ ...state, mode: 'edit' }));
  }

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: yupResolver(descriptionSchema),
    defaultValues: {
      cronDescription: '',
    },
  });

  function updateStatusSuccessAlert() {
    closeCancelModal();
    methods.reset({
      cronDescription: '',
    });
    toast.success(t(AlertEnum.SuccessCancel));
  }

  return (
    <>
      <Table.Row>
        <Table.Cell align="left" sx={{ color: '##454545', fontSize: '.875rem !important' }}>
          {data.cronProduct}
        </Table.Cell>
        <Table.Cell align="center" sx={{ color: '##454545', fontSize: '.875rem !important' }}>
          {data.workInstructionDoc}
        </Table.Cell>
        <Table.Cell align="center" sx={{ color: '##454545', fontSize: '.875rem !important' }}>
          {data.workInstructionNumber}
        </Table.Cell>
        <Table.Cell align="center" sx={{ color: '##454545', fontSize: '.875rem !important' }}>
          {data.cronStudyReview}
        </Table.Cell>
        <Table.Cell align="center" sx={{ color: '##454545', fontSize: '.875rem !important' }}>
          {dayjs(data.cronDeadLine).format('DD/MM/YYYY')}
        </Table.Cell>
        <Table.Cell align="center" sx={{ paddingInline: 0 }}>
          <Tag $status={data.cronStatus} $mode="request">
            {t(STATUS_REQUEST[data.cronStatus])}
          </Tag>
        </Table.Cell>
        <TableCell align="center" style={{ width: '4.125rem' }}>
          <RequestActions
            status={data.cronStatus}
            onPreview={() => handleOpenEditModal('preview')}
            onEdit={() => handleOpenEditModal('edit')}
            onCancel={() => handleOpenCancelModal(data.cronId)}
          />
        </TableCell>
      </Table.Row>

      {openEditModal.status && (
        <ModalEditRequest
          isOpen={openEditModal.status}
          mode={openEditModal.mode!}
          handleClose={closeEditModal}
          id={data.cronId}
          handleSuccess={handleSuccessAlert}
          handleEdit={handleEditMode}
        />
      )}

      {openCancelModal.status && (
        <ModalCancelRequest
          isOpen={openCancelModal.status}
          id={data.cronId}
          handleClose={closeCancelModal}
          handleSuccess={updateStatusSuccessAlert}
        />
      )}
    </>
  );
}
